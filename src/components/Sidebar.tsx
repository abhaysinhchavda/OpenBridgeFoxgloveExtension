import React, { useState } from 'react';
import { ObcButton } from "@oicl/openbridge-webcomponents-react/components/button/button";
import { ObiPlaceholder } from "@oicl/openbridge-webcomponents-react/icons/icon-placeholder";
import { ObiManual } from "@oicl/openbridge-webcomponents-react/icons/icon-manual";
import { ObiEnergyBattery } from "@oicl/openbridge-webcomponents-react/icons/icon-energy-battery";
import { ObiWeather } from "@oicl/openbridge-webcomponents-react/icons/icon-weather";
import { ObiRoutePlanning } from "@oicl/openbridge-webcomponents-react/icons/icon-route-planning";
import { ObiAlertList } from "@oicl/openbridge-webcomponents-react/icons/icon-alert-list";
import { ObiSupportGoogle } from "@oicl/openbridge-webcomponents-react/icons/icon-support-google";
import { ObiSettingsIec } from "@oicl/openbridge-webcomponents-react/icons/icon-settings-iec";

interface SidebarProps {
  onNavigate?: (section: string) => void;
  activeSection?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  onNavigate,
  activeSection = 'telem'
}) => {
  const [active, setActive] = useState<string[]>([activeSection]);

  const handleNavigation = (section: string) => {
    setActive(prev => {
      if (prev.includes(section)) {
        return prev.filter(s => s !== section);
      } else {
        return [...prev, section];
      }
    });
    onNavigate?.(section);
  };

  return (
    <div className="sidebar-container">
      {/* Main Navigation Section */}
      <div className="sidebar-nav-section">
        <ObcButton 
          className={`regular sidebar-nav-button ${active.includes('telem') ? 'active' : ''}`}
          onClick={() => handleNavigation('telem')}
        >
          <ObiPlaceholder style={{ width: '30px' }}></ObiPlaceholder>
          <span className="sidebar-label">TELEM</span>
        </ObcButton>

        <ObcButton 
          className={`regular sidebar-nav-button ${active.includes('manual') ? 'active' : ''}`}
          onClick={() => handleNavigation('manual')}
        >
          <ObiManual style={{ width: '30px' }}></ObiManual>
          <span className="sidebar-label">MANUAL</span>
        </ObcButton>

        <ObcButton 
          className={`regular sidebar-nav-button ${active.includes('energy') ? 'active' : ''}`}
          onClick={() => handleNavigation('energy')}
        >
          <ObiEnergyBattery style={{ width: '30px' }}></ObiEnergyBattery>
          <span className="sidebar-label">ENERGY</span>
        </ObcButton>

        <ObcButton 
          className={`regular sidebar-nav-button ${active.includes('weather') ? 'active' : ''}`}
          onClick={() => handleNavigation('weather')}
        >
          <ObiWeather style={{ width: '30px' }}></ObiWeather>
          <span className="sidebar-label">WEATHER</span>
        </ObcButton>

        <ObcButton 
          className={`regular sidebar-nav-button ${active.includes('planning') ? 'active' : ''}`}
          onClick={() => handleNavigation('planning')}
        >
          <ObiRoutePlanning style={{ width: '30px' }}></ObiRoutePlanning>
          <span className="sidebar-label">PLANNING</span>
        </ObcButton>
      </div>

      {/* Spacer to push utility buttons to bottom */}
      <div className="sidebar-spacer"></div>

       {/* Separator Line */}
      <div className="sidebar-separator"></div>

      {/* Utility Buttons Section */}
      <div className="sidebar-utility-section">
        <ObcButton 
          className="regular sidebar-utility-button"
          onClick={() => handleNavigation('alerts')}
        >
          <ObiAlertList style={{ width: '30px' }}></ObiAlertList>
          <span className="sidebar-label">Alerts</span>
        </ObcButton>

        <ObcButton 
          className="regular sidebar-utility-button"
          onClick={() => handleNavigation('help')}
        >
          <ObiSupportGoogle style={{ width: '30px' }}></ObiSupportGoogle>
          <span className="sidebar-label">Help</span>
        </ObcButton>

        <ObcButton 
          className="regular sidebar-utility-button"
          onClick={() => handleNavigation('settings')}
        >
          <ObiSettingsIec style={{ width: '30px' }}></ObiSettingsIec>
          <span className="sidebar-label">Settings</span>
        </ObcButton>

        
      </div>
    </div>
  );
};

export default Sidebar;
