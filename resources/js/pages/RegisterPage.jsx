import React, { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Stack,
  Text,
  useToast,
} from '@chakra-ui/react';

function getCsrfToken() {
  return document
    .querySelector('meta[name="csrf-token"]')
    ?.getAttribute('content');
}

export default function RegisterPage() {
  const toast = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const passwordMismatch = useMemo(() => {
    if (!password || !passwordConfirmation) return false;
    return password !== passwordConfirmation;
  }, [password, passwordConfirmation]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (passwordMismatch) return;

    setSubmitting(true);
    try {
      const res = await fetch('/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'X-CSRF-TOKEN': getCsrfToken() ?? '',
        },
        body: JSON.stringify({
          name,
          email,
          password,
          password_confirmation: passwordConfirmation,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast({
          title: 'Registration failed',
          description: data?.message ?? 'Please check your details.',
          status: 'error',
          duration: 3500,
          isClosable: true,
        });
        return;
      }

      toast({
        title: 'Account created!',
        description: 'You can now log in.',
        status: 'success',
        duration: 1500,
        isClosable: true,
      });

      window.location.href = '/login';
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Flex minH="100vh" align="center" justify="center" bg="gray.50" px={4}>
      <Card w={{ base: '100%', sm: '520px' }} borderRadius="2xl" boxShadow="lg">
        <CardBody p={{ base: 6, sm: 8 }}>
          <Stack spacing={6}>
            <Stack spacing={1}>
              <Heading size="lg">Create account</Heading>
              <Text color="gray.600" fontSize="sm">
                It only takes a minute.
              </Text>
            </Stack>

            <Box as="form" onSubmit={onSubmit}>
              <Stack spacing={4}>
                <FormControl isRequired>
                  <FormLabel>Name</FormLabel>
                  <Input value={name} onChange={(e) => setName(e.target.value)} />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Email</FormLabel>
                  <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Password</FormLabel>
                  <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Confirm password</FormLabel>
                  <Input
                    value={passwordConfirmation}
                    onChange={(e) => setPasswordConfirmation(e.target.value)}
                    type="password"
                  />
                </FormControl>

                {passwordMismatch ? (
                  <Text color="red.500" fontSize="sm">
                    Passwords do not match.
                  </Text>
                ) : null}

                <Button type="submit" colorScheme="red" isLoading={submitting} isDisabled={passwordMismatch}>
                  Register
                </Button>

                <Button
                  variant="ghost"
                  onClick={() => {
                    window.location.href = '/login';
                  }}
                >
                  Back to login
                </Button>
              </Stack>
            </Box>
          </Stack>
        </CardBody>
      </Card>
    </Flex>
  );
}
