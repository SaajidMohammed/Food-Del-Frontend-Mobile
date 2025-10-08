'use client';

import { Create, useForm } from '@refinedev/antd';
import { Form, Input, InputNumber } from 'antd';

type RestaurantPayload = {
  name: string;
  image?: string;
  rating?: number | null;
  delivery_time?: number | null;
  description?: string;
};

export default function RestaurantCreate() {
  const { formProps, saveButtonProps } = useForm<RestaurantPayload>({
    resource: 'restaurants',
  });

  return (
    <Create saveButtonProps={saveButtonProps} title="Create Restaurant">
      <Form layout="vertical" {...formProps}>
        <Form.Item label="Name" name="name" rules={[{ required: true }]}> 
          <Input />
        </Form.Item>
        <Form.Item label="Image URL" name="image"> 
          <Input />
        </Form.Item>
        <Form.Item label="Rating" name="rating"> 
          <InputNumber style={{ width: '100%' }} min={0} max={5} step={0.1} />
        </Form.Item>
        <Form.Item label="Delivery Time (min)" name="delivery_time"> 
          <InputNumber style={{ width: '100%' }} min={5} max={120} />
        </Form.Item>
        <Form.Item label="Description" name="description"> 
          <Input.TextArea rows={4} />
        </Form.Item>
      </Form>
    </Create>
  );
}
