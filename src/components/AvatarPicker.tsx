"use client";

import { useState } from "react";
import { AVATARS } from "@/lib/avatars";
import { Avatar } from "./Avatar";

export function AvatarPicker({ name = "avatar", defaultValue }: { name?: string; defaultValue?: string }) {
  const [value, setValue] = useState(defaultValue || AVATARS[0].id);
  return (
    <fieldset>
      <legend className="mb-2 text-sm text-white/70">Avatar</legend>
      <div className="grid grid-cols-6 gap-2">
        {AVATARS.map((a) => (
          <label key={a.id} className="cursor-pointer" title={a.id}>
            <input
              type="radio"
              name={name}
              value={a.id}
              checked={value === a.id}
              onChange={() => setValue(a.id)}
              className="peer sr-only"
            />
            <span className="block rounded-2xl p-1 ring-2 ring-transparent transition peer-checked:ring-accent peer-focus-visible:ring-white/60 hover:ring-white/30">
              <Avatar id={a.id} size={48} className="w-full! h-auto! aspect-square" />
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
