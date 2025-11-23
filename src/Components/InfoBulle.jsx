import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';

function InfoBullSpell() {
  return (
    <OverlayTrigger
      placement="right"
      overlay={
        <Tooltip id="tooltip-image">
          Infobulle sur une une compétence ou un sort
        </Tooltip>
      }
    >
      <img 
        src="https://via.placeholder.com/150" 
        alt="Exemple" 
        style={{cursor: 'pointer', width: '150px', height: '150px'}}
      />
    </OverlayTrigger>
  );
}

export default InfoBullSpell;
