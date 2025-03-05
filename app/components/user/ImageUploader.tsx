import Image from "next/image";
import { ImagePlus, Trash2 } from "lucide-react";
import React from "react";

interface ImageUploaderProps {
    value?: string; // 現在の画像のURL
    onChange?: (value: string) => void; // 画像変更時のコールバック
    onRemove?: () => void; // 画像削除時のコールバック
    className?: string; // 外部からカスタムクラスを適用
}

const ImageUploader: React.FC<ImageUploaderProps> = ({
                                                         value = "",
                                                         onChange,
                                                         onRemove,
                                                         className = "",
                                                     }) => {
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const file = files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                if (onChange) {
                    onChange(reader.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className={`flex gap-2 justify-center items-center ${className}`}>
            <div
                className={`relative flex-1 mx-auto bg-bg shadow-input rounded-full flex justify-center items-center overflow-hidden transition-all ${
                    value ? "w-full max-w-[200px] aspect-square" : "w-full max-w-[200px] aspect-square"
                }`}
            >
                {value ? (
                    <div className="relative w-full h-full flex justify-center items-center">
                        <Image
                            className="w-full h-full object-cover"
                            src={value || "/placeholder.svg"}
                            width={600}
                            height={400}
                            alt="ユーザーアイコン"
                        />
                        <button
                            onClick={onRemove}
                            className="z-10 absolute top-7 right-7 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition"
                        >
                            <Trash2 size={20} />
                        </button>
                    </div>
                ) : (
                    <label className="w-full h-full flex justify-center items-center cursor-pointer">
                        <ImagePlus className="w-[70px] h-[70px] text-text" />
                        <input
                            type="file"
                            onChange={handleImageChange}
                            accept="image/*"
                            className="absolute w-full h-full opacity-0"
                        />
                    </label>
                )}
            </div>
        </div>
    );
};

export default ImageUploader;
