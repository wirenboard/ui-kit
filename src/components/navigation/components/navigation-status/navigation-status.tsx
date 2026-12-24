import classNames from 'classnames';
import { Tooltip } from '@/components/tooltip';
import { useTranslation } from '@/provider/hooks';
import { type NavigationStatusBadgeProps } from './types';
import './styles.css';

const badgeClasses = {
  connected: 'descriptionStatus-statusConnectedBadge',
  disconnected: 'descriptionStatus-statusDisconnectedBadge',
  reconnecting: 'descriptionStatus-statusReconnectingBadge',
};

const textClasses = {
  connected: 'descriptionStatus-statusConnected',
  disconnected: 'descriptionStatus-statusDisconnected',
  reconnecting: 'descriptionStatus-statusReconnecting',
};

export const NavigationStatusBadge = ({ status, description, isCompact }: NavigationStatusBadgeProps) => {
  const { t } = useTranslation();
  const statusText = status && t(`navigation.connection.${status}`);

  if (isCompact) {
    return status && (
      <div className="descriptionStatus" role="status">
        <Tooltip text={statusText} placement="right" className="navigation-tooltip">
          <div
            role="img"
            aria-label={statusText}
            className={classNames(
              'descriptionStatus-descriptionStatus',
              'descriptionStatus-descriptionStatusCompact',
              badgeClasses[status],
            )}
          />
        </Tooltip>
      </div>
    );
  }

  return (
    <div className="descriptionStatus" role="status">
      {description ? (
        <>
          <div className="descriptionStatus-description" title={description}>{description}</div>
          {status && (
            <div
              role="img"
              aria-label={statusText}
              title={statusText}
              className={classNames('descriptionStatus-descriptionStatus', badgeClasses[status])}
            />
          )}
        </>
      ) : (
        <div className={classNames('descriptionStatus-status', textClasses[status])}>{statusText}</div>
      )}
    </div>
  );
};
