// Toggle notifications on and off, requesting permission if needed.
import React from 'react';
import { observer } from 'mobx-react-lite';
import { useStore } from '../stores';
import ListRow from './ListRow';
import Switch from './Switch';

const NotificationSelector = observer(() => {
  const { notifications } = useStore();

  const permission = notifications.hasPermission ? 'Permission granted' : 'Permission not granted';
  const token = notifications.pushToken ?? notifications.pushError ?? 'Not registered';

  return (
    <ListRow
      icon="bell-outline"
      tone={notifications.isActive ? 'primary' : 'default'}
      title="Notifications"
      subtitle={`${permission}\nPush token: ${token}`}
      right={
        <Switch
          value={notifications.isActive}
          onValueChange={(value) => void notifications.setEnabled(value)}
        />
      }
    />
  );
});

export default NotificationSelector;
