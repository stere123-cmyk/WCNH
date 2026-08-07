// E:\mcnh\kubejs\startup_scripts\fly_drops.js
// 苍蝇粉碎产物：肌肉、角质层、丝线

StartupEvents.registry('item', event => {
  event.create('poopsky:fly_muscle').displayName('苍蝇肌肉');
  event.create('poopsky:fly_cuticle').displayName('苍蝇角质层');
  event.create('poopsky:fly_silk').displayName('苍蝇丝线');
});
