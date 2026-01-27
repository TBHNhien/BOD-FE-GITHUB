import React, { useState } from 'react'
import Select, { MultiValue, StylesConfig } from 'react-select'

export type OptionType = {
  value: string
  label: string
}

// const options: OptionType[] = [
//   { value: 'mortality', label: 'Mortality' },
//   { value: 'bats_at_altitude', label: 'Bats at Altitude' },
// ]

const customStyles: StylesConfig<OptionType, true> = {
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
  multiValue: (styles) => ({
    ...styles,
    backgroundColor: '#9CEE6984',
    color: '#000',
  }),
  multiValueLabel: (styles) => ({
    ...styles,
    color: '#333',
  }),
  multiValueRemove: (styles) => ({
    ...styles,
    color: '#666',
    ':hover': {
      backgroundColor: '#d32f2f',
      color: '#fff',
    },
  }),
}

type MultiSelectTypes = {
  title: string
  placeholder: string
  options: OptionType[]
  selectedValues: any
  isDisabled?: boolean
  onChange: (value: any) => void
}

const MultiSelect = ({
  title,
  placeholder,
  options,
  selectedValues,
  isDisabled = false,
  onChange,
}: MultiSelectTypes) => {
  const handleChange = (selected: MultiValue<OptionType>) => {
    const values = selected.map((option) => option.value)

    onChange(values)
  }

  const selectedOptions = options?.filter((option) =>
    selectedValues.includes(option.value)
  )

  return (
    <div className="w-100">
      <label
        htmlFor="scope-activities"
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
          id="scope-activities"
          options={options}
          isMulti
          isDisabled={isDisabled}
          value={selectedOptions}
          onChange={handleChange}
          styles={customStyles}
          placeholder={placeholder}
          classNamePrefix="react-select"
        />
      )}
    </div>
  )
}

export default MultiSelect
