'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import InputAdornment from '@mui/material/InputAdornment';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CountryType {
    code: string;
    label: string;
    phone: string;
    suggested?: boolean;
}

const countries: readonly CountryType[] = [
    { code: 'IN', label: 'India', phone: '91' },
    { code: 'US', label: 'United States', phone: '1' },
    { code: 'GB', label: 'United Kingdom', phone: '44' },
    { code: 'AU', label: 'Australia', phone: '61' },
    { code: 'CA', label: 'Canada', phone: '1' },
    { code: 'DE', label: 'Germany', phone: '49' },
    { code: 'FR', label: 'France', phone: '33' },
    { code: 'JP', label: 'Japan', phone: '81' },
];

interface CountrySelectProps {
    className?: string;
    inputClassName?: string;
    value?: CountryType | null;
    defaultValue?: CountryType;
    onChange?: (country: CountryType | null) => void;
}

export default function CountrySelect({
    className,
    inputClassName,
    value: controlledValue,
    defaultValue,
    onChange,
}: CountrySelectProps) {
    const [internalValue, setInternalValue] = useState<CountryType | null>(
        defaultValue ?? countries.find((c) => c.code === 'IN') ?? null
    );

    const isControlled = controlledValue !== undefined;
    const value = isControlled ? controlledValue : internalValue;

    const handleChange = (newValue: CountryType | null) => {
        if (!isControlled) {
            setInternalValue(newValue);
        }

        onChange?.(newValue);
    };

    return (
        <Autocomplete
            id="country-select"
            options={countries}
            value={value}
            disableClearable
            className={cn('w-full', className)}
            popupIcon={<ChevronDown className="h-4 w-4 text-gray-500" />}
            onChange={(_, newValue) => {
                handleChange(newValue);
            }}
            getOptionLabel={(option) => option.label}
            sx={{
                width: '100%',

                // remove all borders
                '& .MuiOutlinedInput-notchedOutline': {
                    border: 'none',
                },

                '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline':
                {
                    border: 'none',
                },

                '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline':
                {
                    border: 'none',
                },

                // remove padding
                '& .MuiOutlinedInput-root': {
                    padding: '0 !important',
                },

                '& .MuiAutocomplete-input': {
                    padding: '0 !important',
                },
            }}
            renderOption={(props, option) => {
                const { key, ...optionProps } = props;

                return (
                    <Box
                        key={key}
                        component="li"
                        {...optionProps}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                        }}
                    >
                        <img
                            loading="lazy"
                            width="20"
                            srcSet={`https://flagcdn.com/w40/${option.code.toLowerCase()}.png 2x`}
                            src={`https://flagcdn.com/w20/${option.code.toLowerCase()}.png`}
                            alt=""
                        />

                        <span className="mx-2 text-gray-400">-</span>

                        {option.label}
                    </Box>
                );
            }}
            renderInput={(params) => {
                const {
                    InputProps,
                    InputLabelProps,
                    inputProps,
                    ...restParams
                } = params as any;

                const existingSlotProps = (params as any).slotProps || {};

                return (
                    <TextField
                        {...restParams}
                        placeholder="Choose country"
                        slotProps={{
                            ...existingSlotProps,

                            input: {
                                ...InputProps,
                                ...existingSlotProps.input,

                                className: cn(
                                    '!border-0 !shadow-none !p-0',
                                    inputClassName
                                ),

                                startAdornment: value && (
                                    <InputAdornment
                                        position="start"
                                        sx={{
                                            ml: 0,
                                            mr: 1,
                                        }}
                                    >
                                        <img
                                            loading="lazy"
                                            width="20"
                                            srcSet={`https://flagcdn.com/w40/${value.code.toLowerCase()}.png 2x`}
                                            src={`https://flagcdn.com/w20/${value.code.toLowerCase()}.png`}
                                            alt=""
                                            style={{
                                                flexShrink: 0,
                                            }}
                                        />

                                        <span className="mx-2 text-gray-400">
                                            -
                                        </span>
                                    </InputAdornment>
                                ),
                            },

                            htmlInput: {
                                ...inputProps,
                                ...existingSlotProps.htmlInput,

                                autoComplete: 'new-password',
                                readOnly: true,

                                style: {
                                    cursor: 'pointer',
                                },
                            },

                            inputLabel: {
                                ...InputLabelProps,
                                ...existingSlotProps.inputLabel,
                            },
                        }}
                    />
                );
            }}
        />
    );
}