import React, { useState } from 'react';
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

export default function LoginPage() {
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'X-CSRF-TOKEN': getCsrfToken() ?? '',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast({
          title: 'Login failed',
          description: data?.message ?? 'Invalid credentials.',
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
        return;
      }

      toast({
        title: 'Welcome!',
        description: 'You are now logged in.',
        status: 'success',
        duration: 1500,
        isClosable: true,
      });

      window.location.href = '/dashboard';
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Flex minH="100vh" align="center" justify="center" bg="gray.50" px={4}>
      <Card w={{ base: '100%', sm: '460px' }} borderRadius="2xl" boxShadow="lg">
        <CardBody p={{ base: 6, sm: 8 }}>
          <Stack spacing={6}>
            <Stack spacing={1}>
              <Heading size="lg">Sign in</Heading>
              <Text color="gray.600" fontSize="sm">
                Use your account to continue.
              </Text>
            </Stack>

            <Box as="form" onSubmit={onSubmit}>
              <Stack spacing={4}>
                <FormControl isRequired>
                  <FormLabel>Email</FormLabel>
                  <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Password</FormLabel>
                  <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
                </FormControl>

                <Button type="submit" colorScheme="red" isLoading={submitting}>
                  Login
                </Button>

                <Button
                  variant="ghost"
                  onClick={() => {
                    window.location.href = '/register';
                  }}
                >
                  Create an account
                </Button>
              </Stack>
            </Box>
          </Stack>
        </CardBody>
      </Card>
    </Flex>
  );
}
