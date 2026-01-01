import LoaShap from "@/components/icons/loaShap"
import LoaX from "@/components/icons/LoaX"
import PyramiSix from "@/components/icons/PyramiSix"
import Shapestar from "@/components/icons/Shapestar"
import TOEFLShape from "@/components/icons/TOEFLShape"
import XShape from "@/components/icons/XShape"

export  function shapes(shape:string){
    
    switch(shape){
      case 'shapeStar':
        return <Shapestar />
      case 'toeflshape':
        return <TOEFLShape />
      case 'xshape':
        return <XShape />
      case 'pyramisix':
        return <PyramiSix />
      case 'loashap':
        return <LoaShap />
      case 'loax':
        return <LoaX />
      
    }
  }