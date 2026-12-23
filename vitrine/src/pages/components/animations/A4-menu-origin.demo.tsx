import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useState, type MouseEvent } from "react";
import {
  IconActionButton,
  Menu,
  useMenuAnchor,
  type CanopMenuItemModel,
  type CanopMenuPosition,
} from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

const labels = {
  fr: {
    corners: ["Actions en haut à gauche", "Actions en haut à droite"],
    bottomCorners: ["Actions en bas à gauche", "Actions en bas à droite"],
    area: "Clic droit ici",
    contextMenu: "Menu contextuel",
    rename: "Renommer",
    share: "Partager",
    download: "Télécharger",
    remove: "Supprimer",
  },
  en: {
    corners: ["Top left actions", "Top right actions"],
    bottomCorners: ["Bottom left actions", "Bottom right actions"],
    area: "Right-click here",
    contextMenu: "Context menu",
    rename: "Rename",
    share: "Share",
    download: "Download",
    remove: "Delete",
  },
};

interface MenuDemoProps {
  label: string;
  items: CanopMenuItemModel[];
}

function CornerMenu({ label, items }: MenuDemoProps) {
  const { open, anchorRef, anchorEl, openMenu, closeMenu } = useMenuAnchor();
  return (
    <>
      <IconActionButton ref={anchorRef} icon="more" ariaLabel={label} onClick={openMenu} />
      <Menu open={open} anchorEl={anchorEl} onClose={closeMenu} ariaLabel={label} items={items} />
    </>
  );
}

function ContextArea({ label, items, hint }: MenuDemoProps & { hint: string }) {
  const [position, setPosition] = useState<CanopMenuPosition>();
  const openAtPointer = (event: MouseEvent) => {
    event.preventDefault();
    setPosition({ top: event.clientY, left: event.clientX });
  };

  return (
    <Box
      onContextMenu={openAtPointer}
      sx={{
        gridColumn: "1 / -1",
        justifySelf: "stretch",
        display: "grid",
        placeItems: "center",
        minHeight: "7rem",
      }}
    >
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        {hint}
      </Typography>
      <Menu
        open={position !== undefined}
        position={position}
        onClose={() => setPosition(undefined)}
        ariaLabel={label}
        items={items}
      />
    </Box>
  );
}

function MenuOriginDemo() {
  const t = labels[useDocLocale()];
  const items: CanopMenuItemModel[] = [
    { label: t.rename, icon: "pencil" },
    { label: t.share, icon: "share" },
    { label: t.download, icon: "download" },
    { label: t.remove, icon: "trash", danger: true },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        display: "grid",
        gridTemplateColumns: "auto auto",
        justifyContent: "space-between",
        rowGap: "1rem",
      }}
    >
      {t.corners.map((label) => (
        <CornerMenu key={label} label={label} items={items} />
      ))}
      <ContextArea label={t.contextMenu} hint={t.area} items={items} />
      {t.bottomCorners.map((label) => (
        <CornerMenu key={label} label={label} items={items} />
      ))}
    </Box>
  );
}

export const demo: AnimationDemo = {
  number: 4,
  title: { fr: "Menu né de son bouton", en: "Menu born from its button" },
  ticket: 428,
  gesture: {
    fr: "Ouvrez puis fermez le menu de chaque coin, et faites un clic droit au centre.",
    en: "Open then close the menu in each corner, and right-click in the middle.",
  },
  Component: MenuOriginDemo,
};
