const itemCategoryMap: { [key: string]: string } = {
    'none': '指定なし',
    'capsule_toy': 'カプセルトイ',
    'goods': 'グッズ',
    'toy': 'おもちゃ・フィギュア',
    'book': '本・マンガ',
    'clothing': '衣類',
};

const getCategoryName = (itemCategory: string): string => {
    return itemCategoryMap[itemCategory] ?? '';
};

export default getCategoryName;