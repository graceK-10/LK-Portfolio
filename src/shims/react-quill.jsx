import React from 'react';

export default function ReactQuill({ value, onChange, ...rest }) {
  return (
    <textarea
      {...rest}
      value={value ?? ''}
      onChange={(e) => onChange?.(e.target.value)}
      style={{ width: '100%', minHeight: 200 }}
      placeholder="(Temporary editor stub) Type content here…"
    />
  );
}
