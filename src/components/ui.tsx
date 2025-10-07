'use client';
import React from 'react';

export const Card = ({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`border rounded-lg shadow p-4 mb-4 bg-white ${className}`}
  >
    {children}
  </div>
);

export const Button = ({
  children,
  onClick,
  className = '',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) => (
  <button
    onClick={onClick}
    className={`px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition ${className}`}
  >
    {children}
  </button>
);

export const Input = ({
  value,
  onChange,
  placeholder,
  className = '',
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
}) => (
  <input
    className={`border px-2 py-1 rounded w-full ${className}`}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
  />
);
