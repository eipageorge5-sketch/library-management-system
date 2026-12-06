import { RolesGuard } from './roles.guard';
import { Reflector } from '@nestjs/core';
import { ExecutionContext } from '@nestjs/common';

describe('RolesGuard', () => {
  let guard: RolesGuard;
  let mockReflector: any;

  beforeEach(() => {
    // Create a fresh mock that includes BOTH methods your guard might call
    mockReflector = {
      get: jest.fn(),
      getAllAndOverride: jest.fn(),
    };
    
    guard = new RolesGuard(mockReflector as Reflector);
  });

  it('should be defined', () => {
    expect(guard).toBeDefined();
  });

  it('should return true if no roles are required', () => {
    const mockContext = {
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({
        getRequest: () => ({ user: { role: 'PATRON' } }),
      }),
    } as unknown as ExecutionContext;

    mockReflector.get.mockReturnValue(undefined);
    expect(guard.canActivate(mockContext)).toBe(true);
  });

  it('should return true if user has the required role (LIBRARIAN)', () => {
    const mockContext = {
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({
        getRequest: () => ({ user: { role: 'LIBRARIAN' } }),
      }),
    } as unknown as ExecutionContext;

    mockReflector.get.mockReturnValue(['LIBRARIAN']);
    expect(guard.canActivate(mockContext)).toBe(true);
  });

  it('should return false if user does NOT have the required role', () => {
    const mockContext = {
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({
        getRequest: () => ({ user: { role: 'PATRON' } }),
      }),
    } as unknown as ExecutionContext;

    mockReflector.get.mockReturnValue(['LIBRARIAN']);
    expect(guard.canActivate(mockContext)).toBe(false);
  });
});