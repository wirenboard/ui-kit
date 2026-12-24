import { type MouseEvent, useState } from 'react';
import { WirenBoardLogo, WirenBoardLogoRound } from '@/brand';
import { Navigation } from '@/components/navigation';
import { type NavigationProps } from '@/components/navigation/types';
import {
  ConsoleIcon, DesktopIcon, FileIcon, IntegrationsIcon, LogoutIcon, SettingsIcon, SitemapIcon, StatsIcon,
} from '@/icons';
import { useDocsText } from './locale';

// The menu of a controller for stories. There is no router: clicks on links only change the current path.
export const DemoNavigation = (props: Partial<NavigationProps>) => {
  const text = useDocsText();
  const [path, setPath] = useState(props.currentPath ?? '/dashboards/boiler');
  const [isConsoleOpened, setIsConsoleOpened] = useState(false);

  const items: NavigationProps['items'] = [
    {
      id: 'dashboards',
      label: text('Dashboards', 'Панели'),
      icon: DesktopIcon,
      children: [
        { label: text('List', 'Список'), url: '/dashboards' },
        { label: text('Boiler room', 'Котельная'), url: '/dashboards/boiler' },
        { label: text('Lighting', 'Освещение'), url: '/dashboards/lighting' },
      ],
    },
    { label: text('Devices', 'Устройства'), url: '/devices', icon: SitemapIcon },
    {
      id: 'integrations',
      label: text('Integrations', 'Интеграции'),
      icon: IntegrationsIcon,
      children: [
        { label: 'Zigbee2MQTT', url: 'https://www.zigbee2mqtt.io', isExternal: true, openInNewTab: true },
      ],
    },
    { label: text('History', 'История'), url: '/history', icon: StatsIcon },
    { label: text('Rules', 'Правила'), url: '/rules', icon: FileIcon },
    {
      id: 'settings',
      label: text('Settings', 'Настройки'),
      icon: SettingsIcon,
      children: [
        { label: text('Web UI', 'Веб-интерфейс'), url: '/settings/ui' },
        { label: text('System', 'Система'), url: '/settings/system' },
      ],
    },
  ];

  const actions: NavigationProps['actions'] = [
    { id: 'logout', label: text('Logout', 'Выйти'), icon: LogoutIcon, isDanger: true, onClick: () => {} },
    {
      id: 'debug',
      label: text('Debug', 'Отладка'),
      icon: ConsoleIcon,
      isExpanded: isConsoleOpened,
      onClick: () => setIsConsoleOpened(!isConsoleOpened),
    },
  ];

  const followLink = (ev: MouseEvent) => {
    const href = (ev.target as Element).closest('a')?.getAttribute('href');
    if (href?.startsWith('/')) {
      ev.preventDefault();
      setPath(href);
    }
  };

  return (
    <div style={{ display: 'contents' }} onClick={followLink}>
      <Navigation
        logo={<WirenBoardLogo />}
        logoCompact={<WirenBoardLogoRound />}
        status="connected"
        items={items}
        actions={actions}
        {...props}
        currentPath={path}
      />
    </div>
  );
};
