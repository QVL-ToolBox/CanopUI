import MuiMenu from "@mui/material/Menu";
import type { ReactNode } from "react";
import { Icon, type CanopIconName } from "../Icon";
import { SkeletonScope } from "../Skeleton/SkeletonScope";
import { MenuItem } from "./MenuItem";
import { MenuTransition } from "./MenuTransition";
import { MenuSourceContext } from "./menuSource";
import { menuListSx, menuSurfaceSx } from "./menuSurfaceSx";
import { useMenuSource } from "./useMenuSource";

export interface CanopMenuPosition {
  top: number;
  left: number;
}

export interface CanopMenuItemModel {
  key?: string;
  label: string;
  icon?: CanopIconName;
  onClick?: () => void;
  disabled?: boolean;
  danger?: boolean;
}

export interface CanopMenuProps {
  open: boolean;
  onClose: () => void;
  anchorEl?: HTMLElement | null;
  position?: CanopMenuPosition;
  ariaLabel?: string;
  onItemClick?: () => void;
  items?: CanopMenuItemModel[];
  children?: ReactNode;
}

export function Menu({
  open,
  onClose,
  anchorEl,
  position,
  ariaLabel,
  onItemClick,
  items,
  children,
}: CanopMenuProps) {
  const usePosition = !anchorEl && Boolean(position);
  const source = useMenuSource({ anchorEl, position });

  return (
    <SkeletonScope surface={null}>
      <MenuSourceContext.Provider value={source}>
        <MuiMenu
          open={open}
          onClose={onClose}
          anchorEl={anchorEl ?? undefined}
          anchorReference={usePosition ? "anchorPosition" : "anchorEl"}
          anchorPosition={position ? { top: position.top, left: position.left } : undefined}
          elevation={0}
          slots={{ transition: MenuTransition }}
          slotProps={{
            list: {
              role: "menu",
              "aria-label": ariaLabel,
              onClick: onItemClick,
              sx: menuListSx,
            },
            paper: { sx: menuSurfaceSx },
          }}
        >
          {items?.map((item) => (
            <MenuItem
              key={item.key ?? item.label}
              label={item.label}
              icon={item.icon ? <Icon name={item.icon} size="sm" /> : undefined}
              disabled={item.disabled}
              danger={item.danger}
              onClick={function closeBeforeActingSoAnchorStillExists() {
                onClose();
                item.onClick?.();
              }}
            />
          ))}
          {children}
        </MuiMenu>
      </MenuSourceContext.Provider>
    </SkeletonScope>
  );
}
