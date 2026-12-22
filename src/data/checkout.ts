export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const customer: Customer = { firstName: 'Test', lastName: 'Buyer', postalCode: '12345' };

export const invalidNames = [
  { label: 'digits', value: '12345' },
  { label: 'symbols', value: '@#$%' },
  { label: 'spaces only', value: '   ' },
];

export const missingFieldCases: { field: keyof Customer; error: string }[] = [
  { field: 'firstName', error: 'First Name is required' },
  { field: 'lastName', error: 'Last Name is required' },
  { field: 'postalCode', error: 'Postal Code is required' },
];
