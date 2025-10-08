'use client';

import { List, useTable, EditButton, CreateButton } from '@refinedev/antd';
import { Table } from 'antd';

type Restaurant = {
  id: number;
  name: string;
  rating?: number | null;
  delivery_time?: number | null;
};

export default function RestaurantsList() {
  const { tableProps } = useTable<Restaurant>({ resource: 'restaurants' });
  return (
    <List title="Restaurants" headerButtons={<CreateButton />}>
      <Table rowKey="id" {...tableProps} pagination={false}>
        <Table.Column dataIndex="id" title="ID" width={80} />
        <Table.Column dataIndex="name" title="Name" />
        <Table.Column dataIndex="rating" title="Rating" />
        <Table.Column dataIndex="delivery_time" title="ETA (min)" />
        <Table.Column<Restaurant>
          title="Actions"
          render={(_, record) => <EditButton hideText recordItemId={record.id} />}
        />
      </Table>
    </List>
  );
}
