// Shows OTA update status and lets the user check for / apply an update.
import React from 'react';
import { observer } from 'mobx-react-lite';
import { useStore } from '../stores';
import Button from './Button';
import ListRow from './ListRow';

const LABELS: Record<string, string> = {
  idle: 'Not checked yet',
  checking: 'Checking...',
  'up-to-date': 'You are on the latest version',
  ready: 'Update downloaded - restart to apply',
  unavailable: 'OTA updates are not active (Expo Go / development)',
  error: 'Update check failed',
};

const UpdateSelector = observer(() => {
  const { updates } = useStore();
  const ready = updates.status === 'ready';

  return (
    <ListRow
      icon={ready ? 'cloud-download-outline' : 'update'}
      tone={ready ? 'success' : 'primary'}
      title="App updates"
      subtitle={updates.error ?? LABELS[updates.status] ?? updates.status}
      right={
        <Button
          size="small"
          variant={ready ? 'primary' : 'secondary'}
          title={ready ? 'Restart' : 'Check'}
          onPress={() => {
            if (ready) void updates.apply();
            else void updates.check();
          }}
          disabled={updates.status === 'checking'}
        />
      }
    />
  );
});

export default UpdateSelector;
