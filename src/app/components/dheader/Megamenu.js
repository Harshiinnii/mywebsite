import Menudata from "./Menudata";
import Megamenucolumn from "./Megamenucolumn"
export default function Megamenu({menuname,closemenu}){

    const menu= Menudata.results.find(m=> m.name === menuname)
   
    const hoverMedia = menu?.media?.menuHover || [];

  

    const imageurl = hoverMedia?.path
  ? `https://imagescdn.tasva.com/img/app/${hoverMedia.path.replace(/^\/+/, "")}`
  : null;
    console.log("IMAGE:", imageurl);

    

   if (!menu) return null;
    return(
        <>
        <div className="megamenu">
            <div className="megamenu-inner">

                <div className="mega-columns">
      {menu.groupData.map(group => (
        <Megamenucolumn
          key={group.menuL1LinkId}
          group={group}
          onNavigate={closemenu}
        />
      ))}
    </div>
      {hoverMedia.length > 0 && (
  <div className="mega-images">
    {hoverMedia.map((media) => {

      const imageUrl = `https://imagescdn.tasva.com/img/app/${media.path.replace(/^\/+/, "")}`;

      return (
        <div
          key={media.id}
          className="mega-image"
          onClick={() => window.location.href = media.cta}
        >
          <img src={imageUrl} alt={media.title} />
          <p>{media.title}</p>
        </div>
      );
    })}
  </div>
)}

            
            
            </div>
        </div>
        
        </>
    )
}