'use client';

import { Edit, useForm } from '@refinedev/antd';
import { Form, Input, InputNumber, Select } from 'antd';

type OrderPayload = {
  total: number;
  address: string;
  status?: string;
};

export default function OrderEdit() {
  const { formProps, saveButtonProps } = useForm<OrderPayload>({
    resource: 'orders',
    action: 'edit',
  });

  return (
    <Edit saveButtonProps={saveButtonProps} title="Edit Order">
      <Form layout="vertical" {...formProps}>
        <Form.Item label="Total" name="total" rules={[{ required: true }]}> 
          <InputNumber style={{ width: '100%' }} min={0} step={0.01} />
        </Form.Item>
        <Form.Item label="Address" name="address" rules={[{ required: true }]}> 
          <Input />
        </Form.Item>
        <Form.Item label="Status" name="status"> 
          <Select
            options={[
              { value: 'PLACED', label: 'PLACED' },
              { value: 'CONFIRMED', label: 'CONFIRMED' },
              { value: 'PREPARING', label: 'PREPARING' },
              { value: 'OUT_FOR_DELIVERY', label: 'OUT_FOR_DELIVERY' },
              { value: 'DELIVERED', label: 'DELIVERED' },
              { value: 'CANCELLED', label: 'CANCELLED' },
            ]}
          />
        </Form.Item>
      </Form>
    </Edit>
  );
}
