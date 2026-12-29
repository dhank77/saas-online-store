import type { SVGAttributes } from 'react';

/** Spanduk yang tergantung pada dua tali. */
export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M6 3h4v8h20V3h4v8h3v20l-5.6 5-5.7-5-5.7 5-5.7-5-5.7 5L3 31V11h3V3Zm5 14v4h18v-4H11Zm0 8v3.500h11V25H11Z"
            />
        </svg>
    );
}
