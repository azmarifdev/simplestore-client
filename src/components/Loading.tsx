import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingProps {
    size?: 'sm' | 'md' | 'lg';
    text?: string;
    fullScreen?: boolean;
    className?: string;
}

const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
};

const Loading: React.FC<LoadingProps> = ({ size = 'md', text = 'Loading...', fullScreen = false, className = '' }) => {
    const content = (
        <div className={`flex items-center justify-center ${fullScreen ? 'min-h-screen' : 'p-4'} ${className}`}>
            <div className="flex flex-col items-center space-y-3">
                <Loader2 className={`${sizeClasses[size]} animate-spin text-blue-600`} />
                {text && <p className="text-gray-600 text-sm font-medium">{text}</p>}
            </div>
        </div>
    );

    if (fullScreen) {
        return <div className="fixed inset-0 bg-white bg-opacity-75 backdrop-blur-sm z-50">{content}</div>;
    }

    return content;
};

export default Loading;
