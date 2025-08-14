import { Briefcase, Code, Home, ShoppingCart, Book,type LucideIcon } from 'lucide-react';

export const taskIcons: { [key: string]: { icon: LucideIcon; label: string } } = {
  briefcase: { icon: Briefcase, label: 'Work' },
  code: { icon: Code, label: 'Coding' },
  home: { icon: Home, label: 'Home' },
  shopping: { icon: ShoppingCart, label: 'Shopping' },
  book: { icon: Book, label: 'Reading' },
};

export const defaultIcon = 'briefcase';

export const getIcon = (name: string): LucideIcon => {
  return taskIcons[name]?.icon || taskIcons[defaultIcon].icon;
};
