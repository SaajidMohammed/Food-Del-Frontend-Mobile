'use client';

import { List, useTable, EditButton } from '@refinedev/antd';
import { Table, Tag } from 'antd';

type Order = {
  id: number;
  total: number;
  address: string;
  status?: string;
  createdAt?: string;
};

export default function OrdersList() {
  const { tableProps } = useTable<Order>({ resource: 'orders' });
  return (
    <List title="Orders">
      <Table rowKey="id" {...tableProps} pagination={false}>
        <Table.Column dataIndex="id" title="ID" width={80} />
        <Table.Column dataIndex="total" title="Total" />
        <Table.Column dataIndex="address" title="Address" />
        <Table.Column
          dataIndex="status"
          title="Status"
          render={(value: string) => <Tag color="blue">{value || 'PLACED'}</Tag>}
        />
        <Table.Column dataIndex="createdAt" title="Created" />
        <Table.Column<Order>
          title="Actions"
          render={(_, record) => <EditButton hideText recordItemId={record.id} />}
        />
      </Table>
    </List>
  );
}
