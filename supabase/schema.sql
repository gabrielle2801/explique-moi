-- Create subscriptions table for Premium Entitlements (without Stripe initially)
create table public.subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null unique,
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  status text not null default 'free',
  plan text check (plan in ('monthly', 'yearly')),
  current_period_end timestamptz,
  cancel_at_period_end boolean default false,
  cancel_at timestamptz,
  canceled_at timestamptz,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Enable Row Level Security (RLS)
alter table public.subscriptions enable row level security;

-- Create policy for reading subscription status
-- Users can only read their own subscription.
-- No INSERT/UPDATE/DELETE policies are created on the client side since writes 
-- will be handled later by Stripe webhooks or administrative server scripts.
create policy "Users can read their own subscription"
on public.subscriptions for select
to authenticated
using (auth.uid() = user_id);
