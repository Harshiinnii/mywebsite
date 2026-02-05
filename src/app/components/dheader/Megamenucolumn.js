"use client";

import { useRouter } from "next/navigation";

export default function MegaMenuColumn({ group, onNavigate }) {

  const router = useRouter();

  const handleClick = (url) => {
    onNavigate();          

    if (url.startsWith("http")) {
    window.location.href = url;
    return;
  }

  if (!url.startsWith("/c/")) {
    router.push(url);
    return;
  } 
    router.push(url);     
  };

  return (
    <div className="megacolumn">
      <h4 onClick={()=>handleClick(group.siteLinkRewrite)}>{group.groupName}</h4>

      {group.itemsData?.map(item => (
        <div
          key={item.name}
          className="menu-link"
          onClick={() => handleClick(item.siteLinkRewrite)}
        >
          {item.name}
        </div>
      ))}
    </div>
  );
}
