import { loadQuestionById } from '../src/data/questions/loader';

async function testLoading() {
    const item = await loadQuestionById('animaux_domestiques_0');
    console.log(JSON.stringify({
        id: item?.id,
        activityTitle: item?.activity?.title,
        isSensitive: item?.isSensitive,
        answersOk: !!item?.answers?.age_5
    }, null, 2));
}

testLoading();
