"use client";

import { useState, useEffect } from "react";
import Menudata from "../dheader/Menudata";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import "./MobileSidebar.css";

export default function MobileSidebar({ open, close }) {
  const router = useRouter();

  const [openL0, setOpenL0] = useState(null);
  const [openL1, setOpenL1] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (open) {
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
    }

    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open, mounted]);

  const handleNav = (url) => {
    close();

    if (url.startsWith("http")) {
      window.location.href = url;
    } else {
      router.push(url);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div className={`drawerWrapper ${open ? "show" : ""}`}>
      <div className="mobileSidebar">
        {/* HEADER */}
        <div className="sidebarHeader">
          <div className="left"></div>

          <span className="sprite tasva"></span>

          <div className="right">
            <span className="sprite close" onClick={close}></span>
          </div>
        </div>

        {/* MAIN */}
        <div className="maincontent">
          {Menudata.results.map((menu) => {
            const mediaItems = menu?.media?.menuHover || [];

            return (
              <div key={menu.menuL0LinkId}>
                {/* LEVEL0  */}
                <div
                  className="menuRow"
                  onClick={() => {
                    if (!menu.hasChildren) {
                      handleNav(menu.siteLinkRewrite);
                      return;
                    }

                    setOpenL0(
                      openL0 === menu.menuL0LinkId ? null : menu.menuL0LinkId,
                    );
                    setOpenL1(null);
                  }}
                >
                  {menu.name}

                  {!!menu.hasChildren && (
                    <svg
                      className={`expandIcon ${openL0 === menu.menuL0LinkId ? "open" : ""}`}
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                    >
                      <path d="M16.59 8.59L12 13.17L7.41 8.59L6 10l6 6l6-6z" />
                    </svg>
                  )}
                </div>

                <div className="dropdownline"></div>

                {openL0 === menu.menuL0LinkId && (
                  <div className="submenu">
                    {/* LEVEL 1 */}
                    {menu.groupData.map((group, index) => (
                      <div key={group.menuL1LinkId} className="innermenu">
                        <div
                          className="menuRow level1"
                          onClick={() => {
                            if (!group.itemsData) {
                              handleNav(group.siteLinkRewrite);
                              return;
                            }

                            setOpenL1(
                              openL1 === group.menuL1LinkId
                                ? null
                                : group.menuL1LinkId,
                            );
                          }}
                        >
                          <span className="level1Text">{group.groupName}</span>

                          {!!group.hasChildren && (
                            <svg
                              className={`expandIcon ${openL1 === group.menuL1LinkId ? "open" : ""}`}
                              viewBox="0 0 24 24"
                              width="20"
                              height="20"
                            >
                              <path d="M16.59 8.59L12 13.17L7.41 8.59L6 10l6 6l6-6z" />
                            </svg>
                          )}
                        </div>

                        {/* LEVEL 2 */}
                        {openL1 === group.menuL1LinkId && (
                          <div className="inner2">
                            <div className="submenu level2">
                              {group.itemsData.map((item) => (
                                <div
                                  key={item.name}
                                  className="menuRow level2"
                                  onClick={() =>
                                    handleNav(item.siteLinkRewrite)
                                  }
                                >
                                  {item.name}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {index === menu.groupData.length - 1 &&
                          mediaItems.length > 0 && (
                            <div className="mobileMedia">
                              {mediaItems.map((media) => {
                                const imageUrl = `https://imagescdn.tasva.com/img/app/${media.path.replace(/^\/+/, "")}`;

                                return (
                                  <div
                                    key={media.id}
                                    className="mobileMediaCard"
                                    onClick={() => handleNav(media.cta)}
                                  >
                                    <img
                                      src={imageUrl}
                                      alt={media.title}
                                     
                                    />

                                    <p>{media.title}</p>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* BOTTOM */}
        <div className="bottomLinks">
          <div className="bottoml">Hello Harshini</div>
          <div className="bottoml">Track Orders</div>
          <div className="bottoml">Find Stores</div>

          <div className="last"> 
            <span className="spriteindia"></span>
            INR (₹)</div>
        </div>
      </div>
    </div>,

    document.body,
  );
}
