'use client';

import { Refine } from '@refinedev/core';
import routerProvider from '@refinedev/nextjs-router/app';
import { ConfigProvider, App as AntdApp } from 'antd';
import { authProvider } from '@/lib/authProvider';
import { dataProvider } from '@/lib/refineDataProvider';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider>
      <AntdApp>
        <Refine
          routerProvider={routerProvider}
          dataProvider={dataProvider}
          authProvider={authProvider}
          resources={[
            { name: 'restaurants', list: '/restaurants', create: '/restaurants/create', edit: '/restaurants/[id]/edit' },
            { name: 'orders', list: '/orders', edit: '/orders/[id]/edit' },
          ]}
        >
          {children}
        </Refine>
      </AntdApp>
    </ConfigProvider>
  );
}
