import React from 'react';

// Using React.SVGProps<SVGSVGElement> for type safety on SVG attributes
type IconProps = React.SVGProps<SVGSVGElement>;

export const SalesforceIcon: React.FC<IconProps> = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.0001 8.35126C11.6647 7.99403 11.2721 7.69358 10.8425 7.46521C10.413 7.23684 9.95476 7.08453 9.48286 7.01584C9.01096 6.94715 8.53236 6.96357 8.06456 7.06421C7.59676 7.16485 7.14725 7.3479 6.73691 7.60451C6.32657 7.86111 5.96321 8.18658 5.66448 8.56543C5.36575 8.94428 5.13735 9.37021 4.99049 9.82502C4.84364 10.2798 4.78096 10.7565 4.80556 11.233C4.83016 11.7095 4.94164 12.1788 5.13451 12.6222C5.32737 13.0656 5.59828 13.4771 5.93411 13.8391C6.2731 14.2043 6.67137 14.5074 7.11146 14.7344C7.55155 14.9614 8.02641 15.1077 8.51522 15.1651C9.00403 15.2224 9.49757 15.1895 9.97441 15.0681C10.4513 14.9467 10.9048 14.7388 11.3175 14.4533C11.7302 14.1678 12.0945 13.8099 12.3961 13.395C12.4496 13.3159 12.4921 13.2326 12.5233 13.1455C12.6685 12.7314 12.6970 12.2858 12.6053 11.8596C12.5135 11.4333 12.3048 11.0435 11.9997 10.7431C11.6946 10.4427 11.3061 10.2458 10.8803 10.1785C10.4545 10.1112 10.0125 10.1769 9.61056 10.3683C9.20866 10.5597 8.86536 10.869 8.62531 11.2585C8.38526 11.6481 8.26056 12.0999 8.27061 12.5583C8.28066 13.0166 8.42491 13.4616 8.68351 13.8391C8.75638 13.9515 8.84156 14.0535 8.93722 14.1436C9.20302 14.3905 9.53039 14.551 9.88248 14.606C10.2346 14.6611 10.5968 14.6081 10.9272 14.4533C11.1646 14.3394 11.3787 14.1901 11.562 14.0097C11.9723 13.6062 12.1793 13.0335 12.1287 12.454C12.0781 11.8745 11.7758 11.3414 11.3175 10.9639C10.8592 10.5864 10.2785 10.395 9.69186 10.4357C9.10526 10.4764 8.54786 10.7461 8.16781 11.1895C8.07721 11.2915 7.99891 11.4048 7.93486 11.5273C7.90366 11.5885 7.87246 11.6497 7.87246 11.7222C7.87246 11.8559 7.93486 11.9897 8.04401 12.0999C8.15316 12.2101 8.28691 12.2713 8.42066 12.2713C8.61356 12.2713 8.80646 12.1888 8.95676 12.0387C9.37845 11.6163 9.98061 11.3853 10.5968 11.426C11.2129 11.4667 11.7891 11.776 12.1691 12.2713C12.6071 12.8254 12.7663 13.551 12.5936 14.2384C12.4208 14.9258 11.9333 15.5255 11.2588 15.8907C10.5843 16.2559 9.77881 16.3683 9.01426 16.2085C8.24971 16.0487 7.57591 15.6263 7.11146 15.0153C6.64701 14.4043 6.42596 13.6523 6.49406 12.893C6.56216 12.1337 6.91496 11.426 7.48181 10.9205C8.04866 10.4149 8.79011 10.122 9.56061 10.1006C10.3311 10.0792 11.0827 10.3375 11.6496 10.8217C11.692 10.8624 11.7455 10.8918 11.8041 10.9099C11.9616 10.9639 12.1304 10.9231 12.2641 10.8017C12.3979 10.6803 12.483 10.505 12.483 10.3184C12.483 10.1317 12.3979 9.95641 12.2641 9.835C11.7185 9.30939 11.0287 8.94428 10.2872 8.78448C9.54576 8.62468 8.77526 8.67873 8.04401 8.94198C7.31276 9.20523 6.66176 9.66983 6.17551 10.2713C5.68926 10.8728 5.39411 11.5805 5.32601 12.3168C5.25791 13.0531 5.42341 13.7887 5.79581 14.4172C6.16821 15.0456 6.72976 15.5393 7.40422 15.8248C8.07867 16.1103 8.83027 16.1744 9.56061 16.0146C10.291 15.8548 10.9648 15.4773 11.4913 14.933C12.0178 14.3887 12.3811 13.6967 12.528 12.9447C12.6748 12.1927 12.5979 11.4194 12.3028 10.7117C12.0076 10.004 11.4913 9.40428 10.8315 8.99043C10.1717 8.57658 9.39056 8.37548 8.60101 8.41618C7.81146 8.45688 7.05986 8.73668 6.43811 9.22088C6.2731 9.35463 6.13936 9.50488 6.02051 9.66468C5.87366 9.85133 5.77351 10.065 5.72891 10.2899C5.68431 10.5148 5.69831 10.7473 5.77091 10.9682C5.84351 11.189 5.97236 11.3912 6.14516 11.5542C6.48831 11.8785 6.94786 12.062 7.42471 12.062C7.90156 12.062 8.36111 11.8785 8.70426 11.5542C8.94431 11.3258 9.09116 11.0165 9.12236 10.6859C9.15356 10.3553 9.06646 10.0247 8.87356 9.75498C8.68066 9.48528 8.39186 9.29323 8.07001 9.21313C7.74816 9.13303 7.40821 9.17043 7.10306 9.31973C6.79791 9.46903 6.54011 9.72123 6.36731 10.0305C6.19451 10.3398 6.11541 10.6917 6.13936 11.0435C6.16331 11.3953 6.28916 11.734 6.50281 12.0138C6.71646 12.2936 7.00841 12.4984 7.33756 12.599C7.66671 12.6997 8.01631 12.6924 8.34546 12.5785C8.91231 12.3871 9.34186 11.9379 9.52511 11.3838C9.70836 10.8297 9.62126 10.2185 9.28226 9.75498C8.94326 9.29148 8.38171 8.99098 7.79496 8.94023C7.20821 8.88948 6.63221 9.09428 6.18976 9.50488C5.74731 9.91548 5.50726 10.4881 5.52556 11.0792C5.54386 11.6702 5.82026 12.2335 6.29026 12.637C6.76026 13.0405 7.38886 13.2453 8.01746 13.1945C8.64606 13.1438 9.24556 12.8423 9.67511 12.3581C9.88876 12.1297 10.0401 11.8665 10.1192 11.5867C10.1983 11.3069 10.1983 11.016 10.1192 10.7361C10.0401 10.4562 9.88876 10.193 9.67511 9.96468C9.24556 9.50118 8.64606 9.22088 8.01746 9.22088C7.38886 9.22088 6.77496 9.50118 6.34541 9.96468C5.91586 10.4282 5.66371 11.0421 5.63811 11.683C5.61251 12.3239 5.76386 12.9648 6.07316 13.5281C6.38246 14.0914 6.83846 14.556 7.39171 14.8653C7.94496 15.1746 8.57356 15.3155 9.20216 15.2748C9.83076 15.2341 10.4447 14.9941 10.957 14.5835C11.4693 14.1729 11.8584 13.6096 12.0721 12.9648C12.2857 12.32 12.3169 11.6335 12.1656 10.9856C12.0142 10.3377 11.6872 9.75498 11.2227 9.29148C10.7582 8.82798 10.1775 8.52653 9.56061 8.43843C8.94371 8.35033 8.32406 8.47923 7.79496 8.80353C7.26586 9.12783 6.85201 9.62648 6.61196 10.2185C6.37191 10.8105 6.31566 11.4667 6.45266 12.0999C6.58966 12.733 6.91666 13.3159 7.39171 13.7534C7.86676 14.1909 8.46626 14.4533 9.10226 14.5041C9.73826 14.5548 10.3756 14.3879 10.9021 14.0329C11.4286 13.6779 11.8211 13.1514 12.0281 12.5499C12.2351 11.9483 12.2491 11.3005 12.0659 10.6958C11.8826 10.0911 11.5126 9.56463 11.0003 9.18713C10.488 8.80963 9.85941 8.60158 9.21641 8.58693C8.57341 8.57228 7.94481 8.74298 7.40422 9.07733C6.86362 9.41168 6.44656 9.89588 6.19756 10.4753C5.94856 11.0548 5.87786 11.7026 5.99671 12.3358C6.11556 12.9689 6.41876 13.5518 6.87411 13.9952C7.32946 14.4386 7.91711 14.7216 8.53976 14.7935C9.16241 14.8654 9.79101 14.7245 10.3201 14.3902C10.8492 14.0558 11.253 13.5434 11.4741 12.9447C11.6951 12.3459 11.7236 11.691 11.5541 11.0792C11.3845 10.4673 11.0285 9.93418 10.5401 9.54468C10.0516 9.15518 9.45896 8.93028 8.84501 8.90463C8.23106 8.87898 7.63156 9.05268 7.12606 9.40118C6.62056 9.74968 6.23151 10.256 6.00701 10.8499C5.78251 11.4438 5.73246 12.0915 5.86241 12.7118C5.99236 13.332 6.29746 13.9047 6.74666 14.3481C7.19586 14.7915 7.76876 15.0844 8.38171 15.1818C8.99466 15.2792 9.62326 15.1786 10.1866 14.8931C10.75 14.6076 11.218 14.1517 11.5273 13.5976C11.8366 13.0435 11.9736 12.4173 11.923 11.7904C11.8725 11.1635 11.6375 10.5739 11.2484 10.1067C10.8593 9.63948 10.3343 9.31973 9.75481 9.19833C9.17531 9.07693 8.57581 9.15843 8.04371 9.42853C7.51161 9.70178 7.07361 10.1483 6.78676 10.6958C6.5 11.2433 6.37756 11.8665 6.43381 12.4891C6.49006 13.1117 6.72196 13.7078 7.09801 14.1952C7.47406 14.6826 7.97861 15.0386 8.54456 15.2222C9.11051 15.4058 9.71676 15.4058 10.2827 15.2222C10.8487 15.0386 11.3532 14.6826 11.7293 14.1952C12.1053 13.7078 12.3372 13.1117 12.3935 12.4891C12.4497 11.8665 12.3273 11.2433 12.0395 10.6958C11.7518 10.1483 11.3138 9.70178 10.7817 9.42853C10.2496 9.15528 9.64906 9.07693 9.07061 9.19833C8.49216 9.31973 7.96716 9.63948 7.57801 10.1067C7.18886 10.5739 6.95386 11.1635 6.90336 11.7904C6.85286 12.4173 6.98986 13.0435 7.29916 13.5976C7.60846 14.1517 8.07641 14.6076 8.64096 14.8931C9.20551 15.1786 9.83411 15.2792 10.4471 15.1818C11.06 15.0844 11.6329 14.7915 12.0821 14.3481C12.5313 13.9047 12.8364 13.332 12.9664 12.7118C13.0963 12.0915 13.0463 11.4438 12.8218 10.8499C12.5973 10.256 12.2082 9.74968 11.7027 9.40118C11.1972 9.05268 10.5977 8.87898 9.98376 8.90463C9.36981 8.93028 8.77716 9.15518 8.28871 9.54468C7.80026 9.93418 7.44426 10.4673 7.27466 11.0792C7.10506 11.691 7.13361 12.3459 7.36266 12.9447C7.59171 13.5434 8.00226 14.0558 8.56456 14.3902C9.12686 14.7245 9.75546 14.8654 10.3781 14.7935C11.0008 14.7216 11.5885 14.4386 12.0438 13.9952C12.4991 13.5518 12.8023 12.9689 12.9212 12.3358C13.04 11.7026 12.9693 11.0548 12.7203 10.4753C12.4713 9.89588 12.0543 9.41168 11.5137 9.07733C10.9731 8.74298 10.3445 8.57228 9.70151 8.58693C9.05851 8.60158 8.43086 8.80963 7.91756 9.18713C7.40426 9.56463 7.03426 10.0911 6.85096 10.6958C6.66766 11.3005 6.68166 11.9483 6.88871 12.5499C7.09576 13.1514 7.48826 13.6779 8.01481 14.0329C8.54136 14.3879 9.17871 14.5548 9.81471 14.5041C10.4507 14.4533 11.0502 14.1909 11.5253 13.7534C11.9992 13.3159 18.0857 12.733 18.2227 12.0999C18.3597 11.4667 18.3035 10.8105 18.0634 10.2185C17.8234 9.62648 17.4105 9.12783 16.8814 8.80353C16.3523 8.47923 15.7326 8.35033 15.1157 8.43843C14.4988 8.52653 13.9181 8.82798 13.4537 9.29148C12.9892 9.75498 12.6622 10.3377 12.5108 10.9856C12.3594 11.6335 12.3906 12.32 12.6043 12.9648C12.8179 13.6096 13.207 14.1729 13.7192 14.5835C14.2315 14.9941 14.8454 15.2341 15.474 15.2748C16.1026 15.3155 16.7312 15.1746 17.2844 14.8653C17.8377 14.556 18.2937 14.0914 18.603 13.5281C18.9123 12.9648 19.0635 12.3239 19.0379 11.683C19.0123 11.0421 18.7613 10.4282 18.3307 9.96468C17.9001 9.50118 17.2862 9.22088 16.6576 9.22088C16.029 9.22088 15.4151 9.50118 14.9845 9.96468C14.554 10.4282 14.3018 11.0421 14.2762 11.683C14.2506 12.3239 14.3999 12.9648 14.7112 13.5281L14.7092 13.5302L12.0001 8.35126Z"
    />
  </svg>
);

export const SpinnerIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="spinner-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0070D2" />
                <stop offset="100%" stopColor="#00A1E0" />
            </linearGradient>
        </defs>
        <path d="M12 2.5A9.5 9.5 0 0 1 21.5 12" stroke="url(#spinner-gradient)" strokeWidth="3" strokeLinecap="round" />
    </svg>
);

export const GenerateIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#FFFFFF', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#E0E0E0', stopOpacity: 1 }} />
            </linearGradient>
            <filter id="shadow1" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000000" floodOpacity="0.2"/>
            </filter>
        </defs>
        <g filter="url(#shadow1)">
            <path d="M12 4L19 11H14V17H10V11H5L12 4Z" fill="url(#grad1)" />
            <path d="M5 19H19V21H5V19Z" fill="url(#grad1)" />
        </g>
    </svg>
);

export const ResetIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="reset-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6b7280" />
                <stop offset="100%" stopColor="#4b5563" />
            </linearGradient>
            <filter id="reset-shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.2"/>
            </filter>
        </defs>
        <g filter="url(#reset-shadow)">
            <path d="M12 4.5A7.5 7.5 0 0 1 19.5 12H17.5A5.5 5.5 0 0 0 12 6.5V4.5M12 4.5A7.5 7.5 0 0 0 4.5 12A7.5 7.5 0 0 0 12 19.5A7.5 7.5 0 0 0 19.5 12" stroke="url(#reset-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M4.5 8V4.5H8" stroke="url(#reset-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
    </svg>
);

export const DocumentTextIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="doc-shadow"><feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#doc-shadow)">
            <path d="M6 2H14.5L20 7.5V22H6V2Z" fill="#E9EBF0"/>
            <path d="M14.5 2V7.5H20" fill="#D1D5DB"/>
            <rect x="8" y="12" width="8" height="1.5" rx="0.75" fill="#A7B0C0"/>
            <rect x="8" y="15" width="8" height="1.5" rx="0.75" fill="#A7B0C0"/>
            <rect x="8" y="18" width="5" height="1.5" rx="0.75" fill="#A7B0C0"/>
        </g>
    </svg>
);

export const ChartBarIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="bar-shadow"><feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#bar-shadow)">
            <path d="M7 12H9V20H7V12Z" fill="#00A1E0"/>
            <path d="M11 7H13V20H11V7Z" fill="#0070D2"/>
            <path d="M15 15H17V20H15V15Z" fill="#00A1E0"/>
            <path d="M4 21H20" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"/>
        </g>
    </svg>
);

export const DownloadIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="dl-shadow"><feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#dl-shadow)">
            <path d="M12 15L8 11H11V4H13V11H16L12 15Z" fill="#3B82F6"/>
            <path d="M4 17H20V20H4V17Z" fill="#9CA3AF"/>
        </g>
    </svg>
);

export const CloseIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="close-shadow"><feDropShadow dx="0" dy="1" stdDeviation="0.5" floodOpacity="0.3"/></filter></defs>
        <g filter="url(#close-shadow)" stroke="#6B7280" strokeWidth="3" strokeLinecap="round">
            <line x1="6" y1="6" x2="18" y2="18"/>
            <line x1="18" y1="6" x2="6" y2="18"/>
        </g>
    </svg>
);

export const ExpandIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g stroke="#4B5563" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 3H5C3.89543 3 3 3.89543 3 5V8"/>
            <path d="M16 3H19C20.1046 3 21 3.89543 21 5V8"/>
            <path d="M8 21H5C3.89543 21 3 20.1046 3 19V16"/>
            <path d="M16 21H19C20.1046 21 21 20.1046 21 19V16"/>
        </g>
    </svg>
);

export const BriefcaseIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="case-shadow"><feDropShadow dx="0" dy="2" stdDeviation="1.5" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#case-shadow)">
            <path d="M10 2H14C14 3.10457 13.1046 4 12 4C10.8954 4 10 3.10457 10 2Z" fill="#A56A42"/>
            <rect x="3" y="7" width="18" height="14" rx="2" fill="#D28A5E"/>
            <rect x="2" y="6" width="20" height="1" fill="#A56A42"/>
            <rect x="10" y="12" width="4" height="2" rx="1" fill="#A56A42"/>
        </g>
    </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="check-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4ADE80" />
                <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
            <filter id="check-shadow"><feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.3"/></filter>
        </defs>
        <g filter="url(#check-shadow)">
            <circle cx="12" cy="12" r="10" fill="url(#check-grad)"/>
            <path d="M8.5 12L11 14.5L15.5 10" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
    </svg>
);

export const ShieldCheckIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="shield-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <filter id="shield-shadow"><feDropShadow dx="0" dy="2" stdDeviation="1.5" floodOpacity="0.2"/></filter>
        </defs>
        <g filter="url(#shield-shadow)">
            <path d="M12 2L4 5V11C4 16.523 7.58172 21.7373 12 23C16.4183 21.7373 20 16.523 20 11V5L12 2Z" fill="url(#shield-grad)"/>
            <path d="M10 14L12 16L16 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
    </svg>
);

export const UsersIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="user-shadow"><feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#user-shadow)">
            <path d="M16 21V19C16 16.7909 14.2091 15 12 15H5C2.79086 15 1 16.7909 1 19V21" fill="#9CA3AF"/>
            <circle cx="8.5" cy="10" r="4" fill="#B0B6C2"/>
            <path d="M23 21V19C23 16.7909 21.2091 15 19 15H17" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="18" cy="10" r="4" fill="#B0B6C2"/>
        </g>
    </svg>
);

export const StripeIcon: React.FC<IconProps> = (props) => (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M24 48C37.2548 48 48 37.2548 48 24C48 10.7452 37.2548 0 24 0C10.7452 0 0 10.7452 0 24C0 37.2548 10.7452 48 24 48Z" fill="#635BFF"/>
        <path d="M36.195 27.5671C35.085 28.2371 33.72 28.5291 32.25 28.5291C28.2 28.5291 25.02 26.2411 25.02 22.3331C25.02 18.6671 27.765 16.5381 31.44 16.5381C32.745 16.5381 33.885 16.7461 34.755 17.1351L35.655 16.2971C34.575 15.6891 33.15 15.2691 31.545 15.2691C26.58 15.2691 22.56 18.0041 22.56 22.4241C22.56 26.7531 26.58 29.8031 31.845 29.8031C33.45 29.8031 34.92 29.4761 36.105 28.8061L36.195 27.5671Z" fill="white"/>
        <path d="M37.3801 11.25H34.4251L26.6851 24.363L29.6251 24.378L37.3801 11.25Z" fill="white"/>
        <path d="M20.97 36.75H23.925L31.665 23.637L28.725 23.622L20.97 36.75Z" fill="white"/>
    </svg>
);

export const GooglePayIcon: React.FC<IconProps> = (props) => (
    <svg width="60" height="24" viewBox="0 0 60 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M5.43 11.12L6.5 8.91H4.35L3.28 11.12H5.43ZM5.48 11.51L2.83 16.5H0.6L4.54 8.5H7.3L11.23 16.5H9.05L6.4 11.51H5.48Z" fill="#5F6368"/>
        <path d="M12.33 11.75C12.33 9.47 13.56 8.5 15.42 8.5C16.5 8.5 17.31 8.92 17.89 9.53L16.63 10.6C16.28 10.23 15.86 10.02 15.42 10.02C14.52 10.02 14.07 10.64 14.07 11.75C14.07 12.86 14.52 13.48 15.42 13.48C15.86 13.48 16.28 13.27 16.63 12.9L17.89 13.97C17.31 14.58 16.5 15 15.42 15C13.56 15 12.33 14.03 12.33 11.75Z" fill="#5F6368"/>
        <path d="M23.16 8.5H24.9V14.8H23.16V8.5Z" fill="#5F6368"/>
        <path d="M27.96 8.79C29.23 8.79 30.13 9.61 30.13 10.96C30.13 12.35 29.23 13.13 27.96 13.13H27.18V14.8H25.44V8.79H27.96ZM27.9 11.75C28.44 11.75 28.75 11.39 28.75 10.92C28.75 10.45 28.44 10.14 27.9 10.14H27.18V11.75H27.9Z" fill="#5F6368"/>
        <path d="M11.693 5.0933C11.693 4.2933 11.08 3.66663 10.3 3.66663C9.52 3.66663 8.90667 4.2933 8.90667 5.0933C8.90667 5.8933 9.52 6.51996 10.3 6.51996C11.08 6.51996 11.693 5.8933 11.693 5.0933ZM11.333 16.5H9.26667V7.16663H11.333V16.5Z" fill="#5F6368"/>
        <path d="M50.41 12.56C50.41 12.16 50.37 11.77 50.3 11.39H44.42V13.62H47.88C47.7 14.48 47.1 15.15 46.3 15.6L46.28 15.62L48.16 17.06L48.22 17.01C49.59 15.75 50.41 14.28 50.41 12.56Z" fill="#4285F4"/>
        <path d="M44.42 17.5C46.12 17.5 47.58 16.92 48.65 15.98L46.88 14.6C46.16 15.1 45.32 15.4 44.42 15.4C42.88 15.4 41.56 14.33 41.13 12.9H41.06L39.2 14.3L39.15 14.41C39.99 16.27 42.06 17.5 44.42 17.5Z" fill="#34A853"/>
        <path d="M41.13 12.9C41.05 12.67 41 12.43 41 12.17C41 11.91 41.05 11.67 41.13 11.44L41.15 11.37L39.21 9.94L39.15 10.05C38.74 10.87 38.5 11.51 38.5 12.17C38.5 12.83 38.74 13.47 39.15 14.29L41.13 12.9Z" fill="#FABB05"/>
        <path d="M44.42 8.94001C45.2 8.94001 46.04 9.24001 46.68 9.83001L48.33 8.24001C47.33 7.37001 46 6.83001 44.42 6.83001C42.06 6.83001 39.99 8.06001 39.15 9.92001L41.13 11.31C41.56 9.98001 42.88 8.94001 44.42 8.94001Z" fill="#E94235"/>
        <path d="M57.6 8.79C58.87 8.79 59.77 9.61 59.77 10.96C59.77 12.35 58.87 13.13 57.6 13.13H56.82V14.8H55.08V8.79H57.6ZM57.54 11.75C58.08 11.75 58.39 11.39 58.39 10.92C58.39 10.45 58.08 10.14 57.54 10.14H56.82V11.75H57.54Z" fill="#5F6368"/>
    </svg>
);

export const SparklesIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="sparkle-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <filter id="sparkle-shadow"><feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.3"/></filter>
        </defs>
        <g filter="url(#sparkle-shadow)">
            <path d="M12 2L14.09 7.91L20 10L14.09 12.09L12 18L9.91 12.09L4 10L9.91 7.91L12 2Z" fill="url(#sparkle-grad)"/>
            <path d="M18 5L19 7L21 8L19 9L18 11L17 9L15 8L17 7L18 5Z" fill="url(#sparkle-grad)" opacity="0.7"/>
            <path d="M6 16L7 18L9 19L7 20L6 22L5 20L3 19L5 18L6 16Z" fill="url(#sparkle-grad)" opacity="0.7"/>
        </g>
    </svg>
);

export const SaveIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="save-shadow"><feDropShadow dx="0" dy="2" stdDeviation="1.5" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#save-shadow)">
            <path d="M3 4C3 3.44772 3.44772 3 4 3H17L21 7V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V4Z" fill="#60A5FA"/>
            <path d="M17 3V7H21" fill="#3B82F6"/>
            <rect x="6" y="13" width="12" height="8" rx="1" fill="#2563EB"/>
            <rect x="8" y="4" width="7" height="5" rx="1" fill="#2563EB"/>
        </g>
    </svg>
);

export const TrashIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="trash-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F87171" />
                <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
            <filter id="trash-shadow"><feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.2"/></filter>
        </defs>
        <g filter="url(#trash-shadow)">
            <path d="M4 6H20L18 21H6L4 6Z" fill="url(#trash-grad)"/>
            <path d="M8 3H16V6H8V3Z" fill="#DC2626"/>
            <rect x="9" y="8" width="2" height="10" rx="1" fill="#FCA5A5"/>
            <rect x="13" y="8" width="2" height="10" rx="1" fill="#FCA5A5"/>
        </g>
    </svg>
);

export const EyeIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <radialGradient id="eye-grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" stopColor="#3B82F6"/>
                <stop offset="100%" stopColor="#2563EB"/>
            </radialGradient>
        </defs>
        <path d="M2 12C2 12 5 5 12 5C19 5 22 12 22 12C22 12 19 19 12 19C5 19 2 12 2 12Z" fill="#BFDBFE"/>
        <circle cx="12" cy="12" r="4" fill="url(#eye-grad)"/>
        <circle cx="13" cy="11" r="1.5" fill="white" opacity="0.7"/>
    </svg>
);

export const InfoIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="info-shadow"><feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#info-shadow)">
            <circle cx="12" cy="12" r="10" fill="#60A5FA"/>
            <path d="M12 11V17" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="12" cy="8" r="1.5" fill="white"/>
        </g>
    </svg>
);

export const BullseyeIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="bull-shadow"><feDropShadow dx="0" dy="2" stdDeviation="1.5" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#bull-shadow)">
            <circle cx="12" cy="12" r="10" fill="#E5E7EB"/>
            <circle cx="12" cy="12" r="7" fill="#F87171"/>
            <circle cx="12" cy="12" r="3" fill="white"/>
        </g>
    </svg>
);

export const ShareIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="share-shadow"><feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#share-shadow)" stroke="#4B5563" strokeWidth="2">
            <path d="M8.59 13.51L15.42 17.49"/>
            <path d="M15.41 6.51L8.59 10.49"/>
        </g>
        <circle cx="18" cy="5" r="3.5" fill="#3B82F6"/>
        <circle cx="6" cy="12" r="3.5" fill="#3B82F6"/>
        <circle cx="18" cy="19" r="3.5" fill="#3B82F6"/>
    </svg>
);

export const QuestionMarkCircleIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="q-shadow"><feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#q-shadow)">
            <circle cx="12" cy="12" r="10" fill="#9CA3AF"/>
            <path d="M9.09 9C9.64 7.62 11.23 7 12.5 7C14.38 7 15.5 8.53 15.5 9.75C15.5 11.45 12.5 11.95 12.5 14" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="12.5" cy="16.5" r="1.5" fill="white"/>
        </g>
    </svg>
);

export const MailIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="mail-shadow"><feDropShadow dx="0" dy="2" stdDeviation="1.5" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#mail-shadow)">
            <path d="M4 6H20L12 14L4 6Z" fill="#9CA3AF"/>
            <path d="M4 6H20V20H4V6Z" fill="#E5E7EB"/>
            <path d="M4 20L12 12L20 20" stroke="#D1D5DB" strokeWidth="2"/>
        </g>
    </svg>
);

export const LinkedInIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export const ClockIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="clock-shadow"><feDropShadow dx="0" dy="2" stdDeviation="1.5" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#clock-shadow)">
            <circle cx="12" cy="12" r="10" fill="white" stroke="#E5E7EB" strokeWidth="1"/>
            <path d="M12 6V12L16 14" stroke="#4B5563" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
    </svg>
);

export const CalendarIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="cal-shadow"><feDropShadow dx="0" dy="2" stdDeviation="1.5" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#cal-shadow)">
            <rect x="3" y="5" width="18" height="16" rx="2" fill="white" stroke="#E5E7EB" strokeWidth="1"/>
            <rect x="3" y="5" width="18" height="4" rx="1" fill="#EF4444"/>
            <circle cx="8" cy="3.5" r="1.5" fill="#4B5563"/>
            <circle cx="16" cy="3.5" r="1.5" fill="#4B5563"/>
        </g>
    </svg>
);

export const LightbulbIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <radialGradient id="bulb-grad" cx="50%" cy="30%" r="70%">
                <stop offset="0%" stopColor="white" />
                <stop offset="100%" stopColor="#FBBF24" />
            </radialGradient>
            <filter id="bulb-shadow"><feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2"/></filter>
        </defs>
        <g filter="url(#bulb-shadow)">
            <path d="M12 2C8.68629 2 6 4.68629 6 8C6 11.866 9.46667 15.3333 10 16H14C14.5333 15.3333 18 11.866 18 8C18 4.68629 15.3137 2 12 2Z" fill="url(#bulb-grad)"/>
            <rect x="8" y="17" width="8" height="4" rx="1" fill="#D1D5DB"/>
        </g>
    </svg>
);

export const StarIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="star-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <filter id="star-shadow"><feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.3"/></filter>
        </defs>
        <g filter="url(#star-shadow)">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="url(#star-grad)"/>
        </g>
    </svg>
);

export const AcademicCapIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="cap-shadow"><feDropShadow dx="0" dy="2" stdDeviation="1.5" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#cap-shadow)">
            <path d="M3 9L12 4L21 9L12 14L3 9Z" fill="#374151"/>
            <path d="M6 11V17C6 17 9 19 12 19C15 19 18 17 18 17V11" fill="#4B5563"/>
            <path d="M19 8V11" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round"/>
        </g>
    </svg>
);

export const PresentationChartBarIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="2" y="4" width="20" height="14" rx="2" fill="#E5E7EB"/>
        <rect x="7" y="11" width="3" height="4" fill="#3B82F6"/>
        <rect x="11" y="8" width="3" height="7" fill="#60A5FA"/>
        <rect x="15" y="13" width="3" height="2" fill="#3B82F6"/>
        <path d="M10 18H14V21H10V18Z" fill="#9CA3AF"/>
        <path d="M4 22H20" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

export const ClipboardDocumentIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="5" y="4" width="14" height="18" rx="2" fill="#E5E7EB"/>
        <rect x="8" y="2" width="8" height="4" rx="1" fill="#9CA3AF"/>
        <rect x="10" y="3" width="4" height="2" rx="0.5" fill="#6B7280"/>
    </svg>
);

export const WrenchScrewdriverIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="tool-shadow"><feDropShadow dx="1" dy="1" stdDeviation="1" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#tool-shadow)">
            <path d="M4 18L10 12M8 20L14 14" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"/>
            <path d="M14.2322 3.76777C15.2085 2.79146 16.7915 2.79146 17.7678 3.76777L20.2322 6.23223C21.2085 7.20854 21.2085 8.79146 20.2322 9.76777L10 20H4V14L14.2322 3.76777Z" fill="#F87171"/>
            <path d="M8 4H10V6H8V4Z" fill="#D1D5DB"/>
            <path d="M12 8H14V10H12V8Z" fill="#D1D5DB"/>
        </g>
    </svg>
);

export const CodeBracketIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M9 4L4 9L9 14" stroke="#4B5563" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 4L20 9L15 14" stroke="#4B5563" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 20L10 18" stroke="#9CA3AF" strokeWidth="3" strokeLinecap="round" />
    </svg>
);

export const BeakerIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M5 3H19V8C19 10.8284 19 12.2426 18.1213 13.1213L15 16.2426V20C15 20.5523 14.5523 21 14 21H10C9.44772 21 9 20.5523 9 20V16.2426L5.87868 13.1213C5 12.2426 5 10.8284 5 8V3Z" fill="#E0F2FE" stroke="#60A5FA" strokeWidth="1.5"/>
        <path d="M9 13H15" stroke="#93C5FD" strokeWidth="1.5"/>
        <path d="M9 16H15L12 13L9 16Z" fill="#60A5FA" opacity="0.5"/>
    </svg>
);

export const ArrowPathIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M19.7999 10.05C19.9295 10.6756 19.995 11.3259 19.995 12C19.995 16.4183 16.4133 20 11.995 20C7.57672 20 3.99497 16.4183 3.99497 12C3.99497 7.58172 7.57672 4 11.995 4C13.8863 4 15.6236 4.63185 17.0049 5.75" stroke="#4B5563" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M16 3V6H19" stroke="#4B5563" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const BookOpenIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M4 5C4 3.89543 4.89543 3 6 3H12V20C7.58172 20 4 16.4183 4 12V5Z" fill="#3B82F6"/>
        <path d="M20 5C20 3.89543 19.1046 3 18 3H12V20C16.4183 20 20 16.4183 20 12V5Z" fill="#60A5FA"/>
        <path d="M12 3V20" stroke="white" strokeWidth="1.5"/>
    </svg>
);

export const ClipboardDocumentCheckIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="5" y="4" width="14" height="18" rx="2" fill="#E5E7EB"/>
        <rect x="8" y="2" width="8" height="4" rx="1" fill="#9CA3AF"/>
        <path d="M9 13L11 15L15 11" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const GaugeIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="12" cy="12" r="9" fill="white" stroke="#E5E7EB" strokeWidth="1"/>
        <path d="M12 12L17 10" stroke="#4B5563" strokeWidth="2" strokeLinecap="round"/>
        <path d="M4.22217 13C5.16834 16.4804 8.30398 19 12.0001 19C15.6961 19 18.8317 16.4804 19.7779 13" stroke="#F87171" strokeWidth="4" strokeLinecap="round"/>
        <path d="M12.0001 5C10.5335 5 9.17834 5.62664 8.22217 6.66981" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round"/>
    </svg>
);

export const ShieldExclamationIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
         <defs>
            <linearGradient id="shield-warn-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <filter id="shield-warn-shadow"><feDropShadow dx="0" dy="2" stdDeviation="1.5" floodOpacity="0.2"/></filter>
        </defs>
        <g filter="url(#shield-warn-shadow)">
            <path d="M12 2L4 5V11C4 16.523 7.58172 21.7373 12 23C16.4183 21.7373 20 16.523 20 11V5L12 2Z" fill="url(#shield-warn-grad)"/>
            <path d="M12 8V13" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="12" cy="16" r="1.5" fill="white"/>
        </g>
    </svg>
);

export const TrendingUpIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M4 18L10 12L14 16L20 10" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 10H20V14" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const TrendingDownIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M4 6L10 12L14 8L20 14" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 14H20V10" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const UserGroupIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs><filter id="ug-shadow"><feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.2"/></filter></defs>
        <g filter="url(#ug-shadow)">
            <path d="M14 20V18C14 16.3431 12.6569 15 11 15H5C3.34315 15 2 16.3431 2 18V20" fill="#9CA3AF"/>
            <circle cx="8" cy="10" r="4" fill="#B0B6C2"/>
            <path d="M22 20V18C22 16.3431 20.6569 15 19 15H17" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="18" cy="10" r="3" fill="#B0B6C2"/>
        </g>
    </svg>
);

export const GlobeAmericasIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="12" cy="12" r="10" fill="#60A5FA"/>
        <path d="M8 3C10 5, 11 8, 10 12C9 16, 9 19, 7 21" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M15 3C16 7, 13 9, 13 12C13 15, 17 17, 16 21" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
);

export const CurrencyDollarIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="12" cy="12" r="10" fill="#4ADE80"/>
        <path d="M12 5V19M15 9C15 7.89543 13.6569 7 12 7C10.3431 7 9 7.89543 9 9C9 10.1046 10.3431 11 12 11C13.6569 11 15 11.8954 15 13C15 14.1046 13.6569 15 12 15C10.3431 15 9 14.1046 9 13" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
);

export const BuildingStorefrontIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M4 21H20V10H4V21Z" fill="#9CA3AF"/>
        <path d="M4 10L12 4L20 10" fill="#6B7280"/>
        <path d="M8 21V14H16V21" fill="#D1D5DB"/>
        <rect x="10" y="16" width="4" height="5" fill="white"/>
    </svg>
);

export const ArrowUpTrayIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M4 15H20V19H4V15Z" fill="#9CA3AF"/>
        <path d="M12 4L16 9H13V15H11V9H8L12 4Z" fill="#3B82F6"/>
    </svg>
);

export const GoogleIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 48 48" {...props}>
    <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12
      c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24
      c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
    <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657
      C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
    <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36
      c-5.222,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
    <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571
      c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
  </svg>
);

export const GitHubIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

export const GSheetIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g fill="none" fillRule="evenodd">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" fill="#34A853"/>
            <path d="M13 9h5.5L13 3.5V9z" fill="#A1C9A0"/>
            <path d="M11.5 18h-3v-1.5h3V18zm0-2.5h-3v-1.5h3v1.5zm0-2.5h-3v-1.5h3V13zm4 5h-3v-1.5h3V18zm0-2.5h-3v-1.5h3v1.5zm0-2.5h-3v-1.5h3V13z" fill="#FFF"/>
        </g>
    </svg>
);

export const UserCircleIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="12" cy="12" r="10" fill="#E5E7EB"/>
        <circle cx="12" cy="9" r="3.5" fill="#B0B6C2"/>
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="none" />
        <path d="M17 18C17 15.2386 14.7614 13 12 13C9.23858 13 7 15.2386 7 18" fill="#B0B6C2"/>
    </svg>
);

export const CameraIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="2" y="7" width="20" height="14" rx="2" fill="#D1D5DB"/>
        <rect x="8" y="5" width="8" height="2" fill="#9CA3AF"/>
        <circle cx="12" cy="14" r="5" fill="#6B7280"/>
        <circle cx="12" cy="14" r="2" fill="#9CA3AF"/>
        <circle cx="18" cy="10" r="1" fill="#9CA3AF"/>
    </svg>
);

export const CreditCardIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="2" y="5" width="20" height="14" rx="2" fill="#4F46E5"/>
        <rect x="2" y="9" width="20" height="3" fill="#3730A3"/>
        <rect x="5" y="14" width="6" height="2" fill="#A5B4FC"/>
    </svg>
);

export const KeyIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="7" cy="17" r="4" fill="#FBBF24"/>
        <path d="M10 14L20 4" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round"/>
        <path d="M17 7L19 9" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

export const ArrowRightOnRectangleIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M15 4H7C5.89543 4 5 4.89543 5 6V18C5 19.1046 5.89543 20 7 20H15" stroke="#6B7280" strokeWidth="2" strokeLinecap="round"/>
        <path d="M11 16L15 12L11 8" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 12H20" stroke="#EF4444" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

export const ServerStackIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="3" y="4" width="18" height="6" rx="1.5" fill="#D1D5DB"/>
        <rect x="3" y="14" width="18" height="6" rx="1.5" fill="#D1D5DB"/>
        <circle cx="7" cy="7" r="1" fill="#4ADE80"/>
        <circle cx="7" cy="17" r="1" fill="#9CA3AF"/>
    </svg>
);

export const TableauIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M2 11h6v11H2zm7.5 4h6v7h-6zm7.5-8h6v15h-6z" />
    </svg>
);

export const AzureIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M5.503 5.5l5.05 10.334 4.545-8.242-2.18-4.735L5.503 5.5z" fill="#0072C6"/>
        <path d="M11.968 18.5H5.503L13.32 5.5l5.177 2.265-6.53 10.735z" fill="#0072C6"/>
    </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M6 9L12 15L18 9" stroke="#6B7280" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const ArrowsRightLeftIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M4 8H20L16 4" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 16H4L8 20" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const DatabaseIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <ellipse cx="12" cy="6" rx="8" ry="3" fill="#60A5FA"/>
        <path d="M4 6V18C4 19.6569 7.58172 21 12 21C16.4183 21 20 19.6569 20 18V6" fill="#BFDBFE"/>
        <path d="M4 12C4 13.6569 7.58172 15 12 15C16.4183 15 20 13.6569 20 12" fill="#93C5FD"/>
    </svg>
);

export const Cog6ToothIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" fill="#9CA3AF"/>
        <path d="M19.4 15L21.5 16.2C21.8 16.4 22 16.8 22 17.2V19.2C22 19.6 21.8 20 21.5 20.2L19.4 21.4C19 21.6 18.6 21.5 18.2 21.2L16.6 19.6C16.3 19.3 16.3 18.8 16.6 18.5L18.2 16.9C18.6 16.5 19 16.6 19.4 15ZM4.6 15L2.5 16.2C2.2 16.4 2 16.8 2 17.2V19.2C2 19.6 2.2 20 2.5 20.2L4.6 21.4C5 21.6 5.4 21.5 5.8 21.2L7.4 19.6C7.7 19.3 7.7 18.8 7.4 18.5L5.8 16.9C5.4 16.5 5 16.6 4.6 15ZM19.4 9L21.5 7.8C21.8 7.6 22 7.2 22 6.8V4.8C22 4.4 21.8 4 21.5 3.8L19.4 2.6C19 2.4 18.6 2.5 18.2 2.8L16.6 4.4C16.3 4.7 16.3 5.2 16.6 5.5L18.2 7.1C18.6 7.5 19 7.4 19.4 9ZM4.6 9L2.5 7.8C2.2 7.6 2 7.2 2 6.8V4.8C2 4.4 2.2 4 2.5 3.8L4.6 2.6C5 2.4 5.4 2.5 5.8 2.8L7.4 4.4C7.7 4.7 7.7 5.2 7.4 5.5L5.8 7.1C5.4 7.5 5 7.4 4.6 9Z" fill="#D1D5DB" opacity="0.6"/>
    </svg>
);

export const ChartPieIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="12" cy="12" r="9" fill="#FBBF24"/>
        <path d="M12 3V12H21C21 7.02944 16.9706 3 12 3Z" fill="#3B82F6"/>
        <path d="M12 12H18.3888C17.3013 17.136 12 21 12 21V12Z" fill="#4ADE80"/>
    </svg>
);

export const ArrowUpRightIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M6 18L18 6M18 6H10M18 6V14" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const ArrowDownRightIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M6 6L18 18M18 18H10M18 18V10" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const PencilIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M20 6L18 4L8 14V16H10L20 6Z" fill="#FBBF24"/>
        <path d="M7 15L4 17V20H7L17 10L15 8L7 15Z" fill="#F59E0B"/>
    </svg>
);

export const NoSymbolIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="12" cy="12" r="9" stroke="#EF4444" strokeWidth="3"/>
        <path d="M6 18L18 6" stroke="#EF4444" strokeWidth="3" strokeLinecap="round"/>
    </svg>
);

export const ClipboardDocumentListIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="5" y="4" width="14" height="18" rx="2" fill="#E5E7EB"/>
        <rect x="8" y="2" width="8" height="4" rx="1" fill="#9CA3AF"/>
        <rect x="8" y="9" width="8" height="1.5" rx="0.75" fill="#A7B0C0"/>
        <rect x="8" y="12" width="6" height="1.5" rx="0.75" fill="#A7B0C0"/>
        <rect x="8" y="15" width="8" height="1.5" rx="0.75" fill="#A7B0C0"/>
    </svg>
);