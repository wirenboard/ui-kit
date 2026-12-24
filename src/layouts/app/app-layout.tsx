import classNames from 'classnames';
import { type AppLayoutProps } from './types';
import './styles.css';

export const AppLayout = ({
  navigation,
  panel,
  panelPosition = 'bottom',
  isFullscreen,
  className,
  children,
}: AppLayoutProps) => (
  <div
    className={classNames('defaultLayout', className, {
      'defaultLayout-consoleRight': !!panel && panelPosition === 'right',
    })}
  >
    <div className="defaultLayout-container">
      {navigation}
      <main
        id="page-wrapper"
        className={classNames('defaultLayout-pageWrapper', {
          'defaultLayout-pageWrapperHmi': isFullscreen,
        })}
      >
        {children}
      </main>
    </div>
    {panel}
  </div>
);
