import { FormEvent, useState } from 'react';
import { ContactFormState } from '../types';

interface UseContactFormResult {
  form: ContactFormState;
  isSubmitting: boolean;
  submitted: boolean;
  updateField: (field: keyof ContactFormState, value: string) => void;
  submitForm: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

const initialState: ContactFormState = { name: '', email: '', message: '' };

export const useContactForm = (): UseContactFormResult => {
  const [form, setForm] = useState<ContactFormState>(initialState);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const updateField = (field: keyof ContactFormState, value: string): void => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const submitForm = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 850));
    setIsSubmitting(false);
    setSubmitted(true);
    setForm(initialState);
  };

  return { form, isSubmitting, submitted, updateField, submitForm };
};
