import { useState } from 'react';

export function useInputState(initialVal: string) {
    const [ value, setValue ] = useState(initialVal);

    const handleChange = (e: Event) => {
        setValue((e.target as HTMLInputElement).value)
    }
    return [value, handleChange];
}