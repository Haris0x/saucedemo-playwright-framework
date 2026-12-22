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

export const missingFieldCases: { id: string; field: keyof Customer; error: string }[] = [
  { id: 'TC_STD_19', field: 'firstName', error: 'Error: First Name is required' },
  { id: 'TC_STD_20', field: 'lastName', error: 'Error: Last Name is required' },
  { id: 'TC_STD_21', field: 'postalCode', error: 'Error: Postal Code is required' },
];
