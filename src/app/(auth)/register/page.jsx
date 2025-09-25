'use client';
import { register } from '@/actions/auth';
import Link from 'next/link';
import { useActionState } from 'react';

export default function Register() {
  const [state, action, isPending] = useActionState(register, undefined);
  return (
    <div className="container w-1/4 m-auto mt-5">
      <h1 className="text-2xl font-bold mb-4">Register User</h1>
      <form action={action} className="space-y-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            className="border-gray-500 border-solid border-2 rounded-sm h-10 px-3"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            className="border-gray-500 border-solid border-2 rounded-sm h-10 px-3"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="cnfPassword">Confirm Password</label>
          <input
            type="password"
            name="cnfPassword"
            className="border-gray-500 border-solid border-2 rounded-sm h-10 px-3"
          />
        </div>
        <div className="flex items-end gap-4">
          <button
            type="submit"
            disabled={isPending}
            className="p-2 bg-black text-white rounded-xl w-[200px]"
          >
            {isPending ? 'Loading...' : 'Submit'}
          </button>
          <Link href="/login">Or login here</Link>
        </div>
      </form>
    </div>
  );
}
