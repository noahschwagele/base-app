import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { RequestHandlerContext } from '../utilities/requestHandler';
import AppText from './Text';
import TextInput from './TextInput';
import Button from './Button';
import Switch from './Switch';

const SUPPORTED_TYPES = [
  'text',
  'number',
  'email',
  'file',
  'image',
  'document',
  'password',
  'textarea',
  'select',
  'multi-select',
  'checkbox',
  'radio',
] as const;

export type FormFieldType = (typeof SUPPORTED_TYPES)[number];
export type FormValue = string | number | boolean | null | undefined | Array<string | number>;
export type FormValues = Record<string, FormValue>;
export type FormOption = string | number | { label?: string; value: string | number };

export interface FormField {
  name: string;
  type: FormFieldType;
  label?: string;
  placeholder?: string;
  required?: boolean;
  hidden?: boolean;
  default?: FormValue;
  options?: FormOption[];
}

/** Shape of the (optional) RequestHandlerContext value. */
interface RequestContextValue {
  loading?: boolean;
  error?: unknown;
  data?: unknown;
  fetchData?: (url: string, options?: RequestInit) => Promise<unknown>;
}

export interface FormProps {
  schema?: FormField[];
  title?: string;
  submitLabel?: string;
  submitUrl?: string;
  method?: string;
  headers?: Record<string, string>;
  initialValues?: FormValues;
  onSubmit?(values: FormValues, requestContext?: RequestContextValue): unknown;
  onSuccess?(values: FormValues): void;
  onError?(error: unknown): void;
  style?: StyleProp<ViewStyle>;
}

interface NormalizedOption {
  label: string;
  value: string | number;
}

const normalizeOptions = (options: FormField['options']): NormalizedOption[] => {
  if (!Array.isArray(options)) return [];

  const result: NormalizedOption[] = [];
  options.forEach((option) => {
    if (typeof option === 'string' || typeof option === 'number') {
      result.push({ label: String(option), value: option });
    } else if (option && typeof option === 'object' && option.value !== undefined) {
      result.push({ label: option.label || String(option.value), value: option.value });
    }
  });
  return result;
};

const getInitialValue = (field: FormField): FormValue => {
  if (field.default !== undefined) return field.default;
  if (field.type === 'multi-select') return [];
  if (field.type === 'checkbox') return false;
  return '';
};

const Form = ({
  schema = [],
  title = 'Form',
  submitLabel = 'Submit',
  submitUrl,
  method = 'POST',
  headers,
  initialValues = {},
  onSubmit,
  onSuccess,
  onError,
  style,
}: FormProps) => {
  const { colors, tokens } = useTheme();
  const requestContext = useContext(RequestHandlerContext as React.Context<RequestContextValue | undefined>);

  const [values, setValues] = useState<FormValues>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [schemaError, setSchemaError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [didSubmit, setDidSubmit] = useState(false);

  const parsedFields = useMemo<FormField[]>(() => {
    if (!Array.isArray(schema)) return [];
    return schema.filter((field) => field && field.name && SUPPORTED_TYPES.includes(field.type));
  }, [schema]);

  useEffect(() => {
    setSchemaError(Array.isArray(schema) ? '' : 'Schema must be an array of field objects.');
  }, [schema]);

  useEffect(() => {
    const nextValues: FormValues = {};

    parsedFields.forEach((field) => {
      nextValues[field.name] =
        initialValues[field.name] !== undefined ? initialValues[field.name] : getInitialValue(field);
    });

    setValues((previousValues) => ({ ...nextValues, ...previousValues }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parsedFields]);

  const setValue = (name: string, value: FormValue) => {
    setValues((previousValues) => ({ ...previousValues, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((previousErrors) => ({ ...previousErrors, [name]: '' }));
    }
  };

  const validateFields = (): boolean => {
    const nextErrors: Record<string, string> = {};

    parsedFields.forEach((field) => {
      if (field.hidden || !field.required) return;

      const value = values[field.name];
      const isEmptyArray = Array.isArray(value) && value.length === 0;
      const isEmptyValue = value === '' || value === null || value === undefined;
      const isUnchecked = field.type === 'checkbox' && value !== true;

      if (isEmptyArray || isEmptyValue || isUnchecked) {
        nextErrors[field.name] = `${field.label || field.name} is required.`;
      }
    });

    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async () => {
    setDidSubmit(false);
    setSubmitError('');

    if (!validateFields()) return;

    const payload: FormValues = {};
    parsedFields.forEach((field) => {
      payload[field.name] = values[field.name];
    });

    try {
      setIsSubmitting(true);

      if (typeof onSubmit === 'function') {
        await onSubmit(payload, requestContext);
      } else if (requestContext?.fetchData && submitUrl) {
        await requestContext.fetchData(submitUrl, {
          method,
          headers: {
            'Content-Type': 'application/json',
            ...(headers || {}),
          },
          body: JSON.stringify(payload),
        });
      } else {
        throw new Error('Provide onSubmit, or submitUrl with RequestHandlerProvider.');
      }

      setDidSubmit(true);
      onSuccess?.(payload);
    } catch (error) {
      const message = error instanceof Error && error.message ? error.message : 'Unable to submit the form.';
      setSubmitError(message);
      onError?.(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderSelectableOptions = (field: FormField, multiple = false) => {
    const options = normalizeOptions(field.options);
    const currentValue = values[field.name];

    return (
      <View style={styles.optionList}>
        {options.map((option) => {
          const isSelected = multiple
            ? Array.isArray(currentValue) && currentValue.includes(option.value)
            : currentValue === option.value;

          return (
            <Pressable
              key={`${field.name}-${String(option.value)}`}
              accessibilityRole={multiple ? 'checkbox' : 'radio'}
              accessibilityState={{ selected: isSelected }}
              style={({ pressed }) => [
                styles.optionChip,
                {
                  borderColor: isSelected ? colors.primary : colors.border,
                  backgroundColor: isSelected ? colors.primaryContainer : colors.surface,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
              onPress={() => {
                if (multiple) {
                  const source = Array.isArray(currentValue) ? currentValue : [];
                  setValue(
                    field.name,
                    source.includes(option.value)
                      ? source.filter((value) => value !== option.value)
                      : [...source, option.value]
                  );
                } else {
                  setValue(field.name, option.value);
                }
              }}
            >
              <AppText
                variant="body2"
                style={styles.optionText}
                color={isSelected ? colors.onPrimaryContainer : colors.text}
              >
                {option.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    );
  };

  const renderError = (errorText?: string) =>
    errorText ? (
      <AppText variant="caption" color={colors.danger} style={styles.errorText}>
        {errorText}
      </AppText>
    ) : null;

  const renderField = (field: FormField) => {
    if (field.hidden) return null;

    const label = field.label || field.name;
    const errorText = fieldErrors[field.name];

    if (field.type === 'checkbox') {
      return (
        <View key={field.name} style={styles.fieldBlock}>
          <Switch
            value={Boolean(values[field.name])}
            onValueChange={(value) => setValue(field.name, value)}
            label={label}
          />
          {renderError(errorText)}
        </View>
      );
    }

    if (field.type === 'select' || field.type === 'multi-select' || field.type === 'radio') {
      return (
        <View key={field.name} style={styles.fieldBlock}>
          <AppText variant="label" color={colors.textMuted} style={styles.label}>
            {label}
          </AppText>
          {renderSelectableOptions(field, field.type === 'multi-select')}
          {renderError(errorText)}
        </View>
      );
    }

    const isTextArea = field.type === 'textarea';
    const keyboardType =
      field.type === 'email' ? 'email-address' : field.type === 'number' ? 'numeric' : 'default';

    const placeholder =
      field.placeholder ||
      (field.type === 'file' || field.type === 'image' || field.type === 'document'
        ? 'Paste file URI or remote URL'
        : '');

    const current = values[field.name];

    return (
      <TextInput
        key={field.name}
        label={label}
        placeholder={placeholder}
        value={current === undefined || current === null ? '' : String(current)}
        onChangeText={(text) => setValue(field.name, text)}
        secureTextEntry={field.type === 'password'}
        keyboardType={keyboardType}
        autoCapitalize={field.type === 'email' || field.type === 'password' ? 'none' : undefined}
        multiline={isTextArea}
        numberOfLines={isTextArea ? 4 : undefined}
        error={Boolean(errorText)}
        errorText={errorText}
      />
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderRadius: tokens.radius.xl,
          shadowColor: colors.shadow,
        },
        style,
      ]}
    >
      <AppText variant="titleLarge" style={styles.title}>
        {title}
      </AppText>

      {schemaError ? (
        <AppText variant="body2" color={colors.danger}>
          {schemaError}
        </AppText>
      ) : (
        parsedFields.map((field) => renderField(field))
      )}

      {submitError ? (
        <AppText variant="body2" color={colors.danger} style={styles.statusText}>
          {submitError}
        </AppText>
      ) : null}

      {!submitError && requestContext?.error ? (
        <AppText variant="body2" color={colors.danger} style={styles.statusText}>
          Request failed. Please try again.
        </AppText>
      ) : null}

      {didSubmit ? (
        <AppText variant="body2" color={colors.success} style={styles.statusText}>
          Form submitted successfully.
        </AppText>
      ) : null}

      <Button
        title={submitLabel}
        onPress={handleSubmit}
        loading={isSubmitting || Boolean(requestContext?.loading)}
        style={styles.submitButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    padding: 18,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  title: {
    marginBottom: 6,
  },
  fieldBlock: {
    marginTop: 10,
  },
  label: {
    marginBottom: 8,
    marginLeft: 4,
  },
  errorText: {
    marginTop: 4,
    marginLeft: 4,
  },
  optionList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionChip: {
    borderWidth: 1.5,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  optionText: {
    fontWeight: '500',
  },
  statusText: {
    marginTop: 10,
  },
  submitButton: {
    marginTop: 16,
  },
});

export default Form;
