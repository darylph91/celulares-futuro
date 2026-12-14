'use client';

import { useState, useRef, useEffect, ReactNode } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './Button';

interface DropdownOption {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

interface DropdownProps {
  options: DropdownOption[];
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  searchable?: boolean;
  maxHeight?: number;
}

export function Dropdown({
  options,
  value,
  onChange,
  placeholder = 'Seleccionar...',
  className,
  disabled = false,
  searchable = false,
  maxHeight = 200,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt =>
    opt.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedOption = options.find(opt => opt.value === value);

  const handleSelect = (option: DropdownOption) => {
    if (!option.disabled) {
      onChange(option.value);
      setIsOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <div ref={dropdownRef} className={cn('relative w-full', className)}>
      <Button
        ref={buttonRef}
        type="button"
        variant="outline"
        className="w-full justify-between text-left"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={cn('truncate', value ? '' : 'text-gray-500 dark:text-gray-400')}>
          {selectedOption?.label || placeholder}
        </span>
        <ChevronDown className={cn('w-5 h-5 flex-shrink-0 transition-transform', isOpen && 'rotate-180')} />
      </Button>

      {isOpen && (
        <div
          className="absolute z-50 mt-2 w-full bg-white/95 dark:bg-gray-950/95 backdrop-blur-xl rounded-xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl overflow-hidden animate-fade-in"
          style={{ maxHeight: `${maxHeight}px` }}
          role="listbox"
          aria-label={placeholder}
        >
          {searchable && (
            <div className="p-3 border-b border-gray-200/50 dark:border-gray-700/50">
              <input
                type="text"
                placeholder="Buscar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}
          <div className="overflow-y-auto">
            {filteredOptions.length === 0 ? (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400 text-sm">
                No se encontraron opciones
              </div>
            ) : (
              filteredOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={option.value === value}
                  disabled={option.disabled}
                  onClick={() => handleSelect(option)}
                  className={cn(
                    'w-full px-4 py-3 text-left transition-colors',
                    'hover:bg-gray-100 dark:hover:bg-gray-800/50',
                    'focus:outline-none focus:bg-gray-100 dark:focus:bg-gray-800/50',
                    option.disabled && 'opacity-50 cursor-not-allowed',
                    option.value === value && 'bg-indigo-50/50 dark:bg-indigo-900/20'
                  )}
                >
                  <div className="flex items-center gap-3">
                    {option.icon && <span className="text-gray-400">{option.icon}</span>}
                    <span className={cn('flex-1 truncate', option.value === value ? 'font-medium text-indigo-600 dark:text-indigo-400' : 'text-gray-700 dark:text-gray-300')}>
                      {option.label}
                    </span>
                    {option.value === value && <Check className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface SelectProps {
  options: DropdownOption[];
  value?: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  helperText?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  className?: string;
}

export function Select({
  options,
  value,
  onChange,
  label,
  error,
  helperText,
  placeholder,
  disabled,
  required,
  name,
  className,
}: SelectProps) {
  const inputId = name || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <Dropdown
        options={options}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={className}
      />
      {error && (
        <p className="mt-1.5 text-sm text-red-500" role="alert">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
      )}
      <input type="hidden" name={name} value={value || ''} />
    </div>
  );
}