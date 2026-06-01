'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Routs } from '@/constants/enums';
import { header } from '@/dictionaries/ar.json';

import Link from '../link';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { logger } from '@/lib/logger';

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm) {
        logger.log('search for', searchTerm);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <div className="flex flex-row-reverse items-center gap-2 md:gap-4 w-full">
      <Button className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-4 md:px-10 rounded-xl font-normal shadow-sm shrink-0 transition-all active:scale-95 text-xs md:text-base">
        <Link href={Routs.REQUEST_A_QUOTE}> {header.requestAQuote}</Link>
      </Button>

      <span className="text-muted-foreground font-medium hidden md:block text-sm shrink-0">
        {header.Or}
      </span>

      <div className="relative flex flex-row-reverse flex-1 items-center border-2 border-border rounded-xl bg-background overflow-hidden focus-within:ring-2 focus-within:ring-primary/20 transition-all">
        <Select dir="rtl" defaultValue="workers">
          <SelectTrigger className="w-[110px] md:w-[130px] border-none shadow-none focus:ring-0 text-secondary-foreground font-medium h-12 rounded-none px-2 md:px-4 shrink-0">
            <SelectValue placeholder={header.workers} />
          </SelectTrigger>
          <SelectContent className="bg-popover text-popover-foreground">
            <SelectItem value="workers" className=" cursor-pointer">
              {header.workers}
            </SelectItem>
            <SelectItem value="projects" className="cursor-pointer">
              {header.projects}
            </SelectItem>
          </SelectContent>
        </Select>

        <div className="w-px h-8 bg-border shrink-0" />

        <Input
          type="text"
          placeholder={header.searchHere}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 border-none shadow-none focus-visible:ring-0 text-right h-12 text-sm md:text-base pr-4 bg-transparent placeholder:text-muted-foreground min-w-[50px]"
        />
      </div>
    </div>
  );
}
