import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { UDSConfigProvider, configToUDSConfigContext } from '@yahoo/uds';
import { defaultTokensConfig } from '@yahoo/uds/defaultTokensConfig';
import './index.css';
import App from './App';

const udsConfigValue = configToUDSConfigContext(defaultTokensConfig);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UDSConfigProvider value={udsConfigValue}>
      <App />
    </UDSConfigProvider>
  </StrictMode>,
);
