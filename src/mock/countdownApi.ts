const deadlineDate = new Date(2025, 10, 5);

const getCountdownApiResponseMock = () => {

    const now = Date.now();
    const secondsLeft = Math.ceil((deadlineDate.getTime() - now) / 1000);

    return { secondsLeft  };

}

export { getCountdownApiResponseMock };