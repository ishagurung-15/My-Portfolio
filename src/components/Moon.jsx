import { Fragment } from 'react';
import './Moon.css';

function Moon() {
  const craters = [
    { size: 150, top: "16%", left: "21%", opacity: 0.5, elongate: 1 },
    { size: 58, top: "24%", left: "60%", opacity: 0.4 },
    { size: 210, top: "43%", left: "29%", opacity: 0.45, elongate: 1.25 },
    { size: 85, top: "50%", left: "68%", opacity: 0.4 },
    { size: 45, top: "13%", left: "72%", opacity: 0.5 },
    { size: 120, top: "65%", left: "17%", opacity: 0.42, elongate: 0.8 },
    { size: 55, top: "71%", left: "53%", opacity: 0.5, rayed: true },
    { size: 38, top: "36%", left: "12%", opacity: 0.4 },
    { size: 140, top: "76%", left: "73%", opacity: 0.4 },
    { size: 26, top: "58%", left: "44%", opacity: 0.5 },
    { size: 34, top: "7%", left: "45%", opacity: 0.4 },
    { size: 70, top: "29%", left: "80%", opacity: 0.4, rayed: true },
    { size: 18, top: "61%", left: "30%", opacity: 0.5 },
    { size: 22, top: "19%", left: "38%", opacity: 0.45 },
    { size: 48, top: "82%", left: "39%", opacity: 0.4 },
    { size: 14, top: "48%", left: "58%", opacity: 0.5 },
    { size: 30, top: "34%", left: "50%", opacity: 0.42 },
  ];

  const maria = [
    { width: 380, height: 260, top: "8%", left: "6%" },
    { width: 320, height: 300, top: "36%", left: "20%" },
    { width: 260, height: 210, top: "54%", left: "54%" },
    { width: 160, height: 140, top: "12%", left: "58%" },
  ];

  return (
    <div className="moon-container">
      <div className="moon-halo"></div>

      <div className="moon">
        {/* Maria - dark basaltic plains */}
        {maria.map((m, index) => (
          <span
            key={`mare-${index}`}
            className="mare"
            style={{
              width: `${m.width}px`,
              height: `${m.height}px`,
              top: m.top,
              left: m.left,
            }}
          />
        ))}

        {/* Craters (with ray systems for the freshest ones) */}
        {craters.map((crater, index) => (
          <Fragment key={index}>
            {crater.rayed && (
              <span
                className="crater-rays"
                style={{
                  width: `${crater.size * 2.6}px`,
                  height: `${crater.size * 2.6}px`,
                  top: `calc(${crater.top} - ${crater.size * 0.8}px)`,
                  left: `calc(${crater.left} - ${crater.size * 0.8}px)`,
                }}
              />
            )}
            <span
              className="crater"
              style={{
                width: `${crater.size}px`,
                height: `${crater.size * (crater.elongate || 1)}px`,
                top: crater.top,
                left: crater.left,
                opacity: crater.opacity,
              }}
            />
          </Fragment>
        ))}

        {/* Faint blue-grey light bounced from Earth on the dark limb */}
        <div className="moon-earthshine"></div>

        {/* Lighting / terminator */}
        <div className="moon-shadow"></div>
      </div>
    </div>
  );
}

export default Moon;
