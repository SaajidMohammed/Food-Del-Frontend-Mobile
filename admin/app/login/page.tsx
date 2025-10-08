'use client';

import { useState } from 'react';
import { useLogin } from '@refinedev/core';
import { Card, Typography, Form, Input, Button } from 'antd';

export default function LoginPage() {
  const { mutate: login } = useLogin();
  const [submitting, setSubmitting] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    setSubmitting(true);
    login(
      { email, password },
      {
        onSettled: () => setSubmitting(false),
      },
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card style={{ maxWidth: 420, width: '100%' }}>
        <Typography.Title level={3} style={{ textAlign: 'center' }}>
          Admin Login
        </Typography.Title>
        <Form layout="vertical" onFinish={handleSubmit}>
          <Form.Item label="Email" required>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              autoFocus
            />
          </Form.Item>
          <Form.Item label="Password" required>
            <Input.Password
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
            />
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={submitting}>
            Sign in
          </Button>
        </Form>
      </Card>
    </div>
  );
}
