"use client";

import { Disclosure } from "@headlessui/react";
import { ChevronUpIcon } from "@heroicons/react/24/outline";

interface FAQProps {
  items: {
    question: string;
    answer: string;
  }[];
}

export const FAQ = ({ items }: FAQProps) => (
  <div className="space-y-4">
    {items.map((item) => (
      <Disclosure key={item.question} as="div" className="card-glass gradient-ring rounded-2xl">
        {({ open }) => (
          <>
            <Disclosure.Button className="flex w-full items-center justify-between px-6 py-5 text-left">
              <span className="text-base font-semibold text-white">{item.question}</span>
              <ChevronUpIcon
                className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-180 text-secondary" : "text-slate-300"}`}
              />
            </Disclosure.Button>
            <Disclosure.Panel className="border-t border-white/10 px-6 pb-6 pt-4 text-sm text-slate-300">
              {item.answer}
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
    ))}
  </div>
);
