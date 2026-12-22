import { Button } from "@pulsekit/ui";
import type { AuthProvider } from "../types";

export interface ProviderRowProps {
  providers: AuthProvider[];
  onSelect: (providerId: string) => void;
  disabled?: boolean;
}

/** 第三方登录入口：图标与文案都由数据侧提供，模块不内置任何品牌图标 */
export function ProviderRow({ providers, onSelect, disabled }: ProviderRowProps) {
  if (!providers.length) return null;

  return (
    <div className="grid grid-cols-2 gap-3">
      {providers.map((provider) => (
        <Button
          key={provider.id}
          variant="outline"
          size="md"
          disabled={disabled}
          onClick={() => onSelect(provider.id)}
        >
          {provider.icon}
          {provider.label}
        </Button>
      ))}
    </div>
  );
}
