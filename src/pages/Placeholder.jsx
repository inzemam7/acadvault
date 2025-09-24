import React from 'react';
import Card from '../components/Card';

export default function Placeholder({ title }) {
  return (
    <Card title={title}>This is the {title} page.</Card>
  );
} 