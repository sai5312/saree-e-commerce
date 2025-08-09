import React, { forwardRef } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

const FormInput = forwardRef(({ 
  label,
  type = 'text',
  name,
  id,
  value,
  onChange,
  onBlur,
  placeholder,
  required = false,
  disabled = false,
  error,
  helper,
  icon: Icon,
  showPasswordToggle = false,
  onPasswordToggle,
  showPassword = false,
  className = '',
  inputClassName = '',
  labelClassName = '',
  ...props
}, ref) => {
  const inputId = id || name;

  return (
    <div className={`space-y-1 ${className}`}>
      {label && (
        <label 
          htmlFor={inputId} 
          className={`block text-sm font-medium text-gray-700 ${labelClassName}`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon size={16} className="text-gray-400" />
          </div>
        )}
        
        <input
          ref={ref}
          type={type}
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={`
            w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm transition-all duration-200
            focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500 gradient-border
            disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
            ${Icon ? 'pl-10' : ''}
            ${showPasswordToggle ? 'pr-10' : ''}
            ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : ''}
            ${inputClassName}
          `}
          {...props}
        />
        
        {showPasswordToggle && (
          <button
            type="button"
            onClick={onPasswordToggle}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            {showPassword ? (
              <EyeOff size={16} className="text-gray-400 hover:text-gray-600" />
            ) : (
              <Eye size={16} className="text-gray-400 hover:text-gray-600" />
            )}
          </button>
        )}
      </div>
      
      {error && (
        <div className="flex items-center space-x-1 text-red-600">
          <AlertCircle size={14} />
          <span className="text-sm">{error}</span>
        </div>
      )}
      
      {helper && !error && (
        <p className="text-sm text-gray-500">{helper}</p>
      )}
    </div>
  );
});

FormInput.displayName = 'FormInput';

// Select component
export const FormSelect = forwardRef(({
  label,
  name,
  id,
  value,
  onChange,
  onBlur,
  options = [],
  placeholder = 'Select an option',
  required = false,
  disabled = false,
  error,
  helper,
  className = '',
  selectClassName = '',
  labelClassName = '',
  ...props
}, ref) => {
  const selectId = id || name;

  return (
    <div className={`space-y-1 ${className}`}>
      {label && (
        <label 
          htmlFor={selectId} 
          className={`block text-sm font-medium text-gray-700 ${labelClassName}`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <select
        ref={ref}
        id={selectId}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={required}
        disabled={disabled}
        className={`
          w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm transition-all duration-200
          focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500 gradient-border
          disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
          ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : ''}
          ${selectClassName}
        `}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option 
            key={typeof option === 'string' ? option : option.value} 
            value={typeof option === 'string' ? option : option.value}
          >
            {typeof option === 'string' ? option : option.label}
          </option>
        ))}
      </select>
      
      {error && (
        <div className="flex items-center space-x-1 text-red-600">
          <AlertCircle size={14} />
          <span className="text-sm">{error}</span>
        </div>
      )}
      
      {helper && !error && (
        <p className="text-sm text-gray-500">{helper}</p>
      )}
    </div>
  );
});

FormSelect.displayName = 'FormSelect';

// Textarea component
export const FormTextarea = forwardRef(({
  label,
  name,
  id,
  value,
  onChange,
  onBlur,
  placeholder,
  required = false,
  disabled = false,
  error,
  helper,
  rows = 4,
  className = '',
  textareaClassName = '',
  labelClassName = '',
  ...props
}, ref) => {
  const textareaId = id || name;

  return (
    <div className={`space-y-1 ${className}`}>
      {label && (
        <label 
          htmlFor={textareaId} 
          className={`block text-sm font-medium text-gray-700 ${labelClassName}`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <textarea
        ref={ref}
        id={textareaId}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        rows={rows}
        className={`
          w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm transition-all duration-200
          focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500 gradient-border
          disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
          resize-vertical
          ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : ''}
          ${textareaClassName}
        `}
        {...props}
      />
      
      {error && (
        <div className="flex items-center space-x-1 text-red-600">
          <AlertCircle size={14} />
          <span className="text-sm">{error}</span>
        </div>
      )}
      
      {helper && !error && (
        <p className="text-sm text-gray-500">{helper}</p>
      )}
    </div>
  );
});

FormTextarea.displayName = 'FormTextarea';

export default FormInput;
