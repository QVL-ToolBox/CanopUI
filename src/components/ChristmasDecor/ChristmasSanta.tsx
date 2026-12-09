const GREEN_GIFT = "M17.8 12.2L18.6 8.4L22.2 9.2L21.4 13Z";
const WHITE_GIFT = "M24.4 12.4L25 8.8L28.2 9.4L27.6 13Z";
const RED_GIFT = "M21.4 12V7.2H25.2V12Z";
const RIBBONS =
  "M23.3 7.2V12M21.4 9.2H25.2M23.3 7.2C22.5 6.2 21.7 6.6 22.5 7.2M23.3 7.2C24.1 6.2 24.9 6.6 24.1 7.2M20.4 8.8L19.6 12.6";
const SACK =
  "M16.6 20C15.6 17 16 13.8 17.6 11.4C20.4 12.2 23.8 12.2 26.6 11.2C28.2 13.6 28.4 16.8 27.4 20Z";
const COAT =
  "M25.6 21C25 17.6 25.4 14.2 27.2 12C28.4 10.6 30.4 10 32 10.6C33.6 11.2 34.4 12.8 34.8 14.6C35.4 16.4 35.6 19 35 21Z";
const COAT_TRIM = "M33.4 13.2C34 15 34.4 17.6 34.2 20.4L35.2 20.6C35.6 17.8 35.4 15 34.6 12.8Z";
const BELT = "M25.1 17.2C28.4 17.6 31.8 17.7 35.4 17.2L35.5 18.6C31.8 19.1 28.4 19 25.2 18.6Z";
const BUCKLE = "M32.2 17.1H33.8V18.8H32.2Z";
const BEARD =
  "M30.4 7.8C30.2 9.8 31.4 12.2 33.6 13.8C34 12.8 34.8 11.4 34.8 9.8C34.8 9.2 34.6 8.8 34.4 8.6C33.6 9.4 32.2 9.4 31.2 8.6Z";
const HAT =
  "M30.6 7.4C29.6 6 28.2 5 26.4 4.4C28.2 3.2 30 2.6 31.8 2.8C33.6 3 34.4 4.6 34.4 6.6V7.4Z";
const BRIM = "M30.2 7C31.6 6.4 33.4 6.4 34.8 6.9V8C33.4 7.6 31.6 7.6 30.2 8.2Z";
const ARM = "M29.8 12.2C32.4 12 35.2 13.4 37.6 14.8L37.8 17.2C35.4 16.6 32.6 16 30.2 15.8Z";
const SLEEVE_SEAM = "M30.4 15.8C32.6 16 35.2 16.6 37.4 17.2";
const CUFF = "M37 14.4L38.4 15.2L38.6 17.6L37.2 17.2Z";

export function ChristmasSanta() {
  return (
    <g>
      <path data-part="gift" d={GREEN_GIFT} />
      <path data-part="fur" d={WHITE_GIFT} />
      <path data-part="coat" d={RED_GIFT} />
      <path data-part="gilt" d={RIBBONS} strokeWidth="0.5" />
      <path data-part="sack" d={SACK} />
      <path data-part="coat" d={COAT} />
      <path data-part="fur" d={COAT_TRIM} />
      <path data-part="belt" d={BELT} />
      <path data-part="gold" d={BUCKLE} />
      <ellipse data-part="skin" cx="32.8" cy="8.8" rx="1.5" ry="1.4" />
      <path data-part="fur" d={BEARD} />
      <circle data-part="skin" cx="34.3" cy="9" r="0.55" />
      <path data-part="coat" d={HAT} />
      <path data-part="fur" d={BRIM} />
      <circle data-part="fur" cx="25.6" cy="4.2" r="1.15" />
      <path data-part="coat" d={ARM} />
      <path data-part="seam" d={SLEEVE_SEAM} strokeWidth="0.4" />
      <path data-part="fur" d={CUFF} />
      <circle data-part="belt" cx="39.4" cy="16.4" r="1.05" />
    </g>
  );
}
