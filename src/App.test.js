import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import emailjs from 'emailjs-com';
import App from './App';

jest.mock('react-particles-js', () => () => null);
jest.mock('react-typed', () => () => null);
jest.mock('emailjs-com', () => ({ send: jest.fn() }));

const fillForm = () => {
  fireEvent.input(screen.getByLabelText('Name'), { target: { value: 'A Recruiter With A Long Name' } });
  fireEvent.input(screen.getByLabelText('Email'), { target: { value: 'recruiter@example.com' } });
  fireEvent.input(screen.getByLabelText('Subject'), { target: { value: 'A job' } });
  fireEvent.input(screen.getByLabelText('Message'), { target: { value: 'Hello' } });
  fireEvent.click(screen.getByRole('button', { name: 'Send message' }));
};

beforeEach(() => {
  emailjs.send.mockReset();
  render(<App />);
});

test('opens a project with its demo and code links', () => {
  fireEvent.click(screen.getByRole('button', { name: 'Node.js Image Upload' }));
  const project = within(screen.getByRole('dialog'));
  expect(project.getByRole('link', { name: 'Live demo' })).toHaveAttribute('href', 'https://cosmel-node-images.vercel.app/');
  expect(project.getByRole('link', { name: 'GitHub code' })).toHaveAttribute(
    'href',
    'https://github.com/cvilla714/aws-graphql-project',
  );
});

test('closes the phone menu after a link is chosen', () => {
  const toggle = screen.getByRole('button', { name: 'Toggle navigation' });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(screen.getByText('portfolio', { selector: 'a' }));
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('sends the form without a phone number', async () => {
  emailjs.send.mockResolvedValue({});
  fillForm();
  expect(await screen.findByText(/Message sent!/)).toBeInTheDocument();
  expect(emailjs.send).toHaveBeenCalledTimes(1);
  expect(screen.getByLabelText('Message')).toHaveValue('');
});

test('says so and keeps the message when sending fails', async () => {
  emailjs.send.mockRejectedValue(new Error('offline'));
  fillForm();
  expect(await screen.findByText(/could not be sent/)).toBeInTheDocument();
  await waitFor(() => expect(screen.getByRole('button', { name: 'Send message' })).toBeEnabled());
  expect(screen.getByLabelText('Message')).toHaveValue('Hello');
});
