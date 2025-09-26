const credits = ((credits) => {
  console.log("init value:", credits);

  return () => {
    credits -= 1;
    if (credits > 0)
      console.log(`playing game, ${credits} credit(s) remaining`);
    if (credits <= 0) console.log("not enough credits");
  };
})(3);

credits();
credits();
credits();
credits();
