import React from 'react'
import Select, { StylesConfig } from 'react-select'

export type OptionType = {
  value: string
  label: string
}

const customStyles: StylesConfig<OptionType, false> = {
  control: (styles) => ({
    ...styles,
    borderColor: '#e0e0e0',
    padding: 1,
    boxShadow: 'none',
    '&:hover': {
      borderColor: '#cfcfcf',
    },
  }),
  option: (styles, { isFocused, isSelected }) => ({
    ...styles,
    backgroundColor: isFocused
      ? '#9CEE6984'
      : isSelected
        ? '#9CEE6984'
        : '#fff',
    color: '#333',
    cursor: 'pointer',
  }),
  singleValue: (styles) => ({
    ...styles,
    color: '#333',
  }),
}

type SingleSelectProps = {
  title: string
  placeholder: string
  options: OptionType[]
  selectedValue: string | null
  isDisabled?: boolean
  isClearable?: boolean
  onChange: (value: string | null) => void
}

const SingleSelect = ({
  title,
  placeholder,
  options,
  selectedValue,
  isDisabled = false,
  isClearable = false,
  onChange,
}: SingleSelectProps) => {
  const handleChange = (selected: OptionType | null) => {
    onChange(selected ? selected.value : null)
  }

  const selectedOption = options?.find(
    (option) => option.value === selectedValue
  )

  return (
    <div className="w-100">
      <label
        htmlFor="single-select"
        style={{
          display: 'block',
          marginBottom: '8px',
          fontSize: '14px',
          fontWeight: 'bold',
          color: '#333',
        }}
      >
        {title}
      </label>
      {options?.length > 0 && (
        <Select
          id="single-select"
          options={options}
          isDisabled={isDisabled}
          isClearable={isClearable}
          value={selectedOption || null}
          onChange={handleChange}
          styles={customStyles}
          placeholder={placeholder}
          classNamePrefix="react-select"
        />
      )}
    </div>
  )
}

export default SingleSelect
