const itemConditionMap: { [key: string]: string } = {
    'new': '新品・未使用',
    'like_new': '目立った傷や汚れなし',
    'good': '傷や汚れあり',
    'poor': '全体的に状態が悪い',
};

const getConditionName = (itemCondition: string): string => {
    return itemConditionMap[itemCondition] ?? '';
};

export default getConditionName;