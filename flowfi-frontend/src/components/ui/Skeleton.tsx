import { cn } from '@/lib/utils'

interface SkeletonProps { className?: string }

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn('animate-pulse rounded-xl bg-[#2D3748]/40', className)} />
}

export function SkeletonCard({ className }: SkeletonProps) {
  return <Skeleton className={cn('h-32 w-full', className)} />
}

export function SkeletonRow({ className }: SkeletonProps) {
  return <Skeleton className={cn('h-14 w-full', className)} />
}
