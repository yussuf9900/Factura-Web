import { FolderOpen, Package, ReceiptText, Store } from 'lucide-react';

export function Inventory2({ className }: { className?: string }) {
  return <Package className={className} aria-hidden="true" />;
}

export function ReceiptLong({ className }: { className?: string }) {
  return <ReceiptText className={className} aria-hidden="true" />;
}

export function FolderCopy({ className }: { className?: string }) {
  return <FolderOpen className={className} aria-hidden="true" />;
}

export function Storefront({ className }: { className?: string }) {
  return <Store className={className} aria-hidden="true" />;
}
