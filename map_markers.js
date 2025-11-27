



let monsters_aipster = document.getElementById('monsters-aipster');
let monsters_pumpkin = document.getElementById('monsters-pumpkin-creeper');
let monsters_crab = document.getElementById('monsters-crab');
let monsters_horned = document.getElementById('monsters-horned-monster');
let monsters_mushroom_squish = document.getElementById('monsters-mushroom-squish');
let monsters_crazy_orange = document.getElementById('monsters-orange-crazy');
let monsters_yellow_puff = document.getElementById('monsters-yellow-puff-monster');
let monsters_bouncing_mushroom = document.getElementById('monsters-bouncing-mushroom');
let monsters_mushroom_ball = document.getElementById('monsters-mushroom-ball');
let monsters_yellow_hairy = document.getElementById('monsters-yellow-hairy-monster');


var aipster_x = ['22960px','23375px','23300px','24010px','24085px','24660px','23662px','23170px','22750px','22286px','21800px','21820px','21185px','20875px','20985px' ,'20700px','20375px'];
var aipster_y = ['-763px','-744px','-839px','-744px','-839px','-907px','-1007px','-973px','-940px','-878px','-810px','-940px','-843px','-895px','-1105px','-1075px','-1010px'];

var aipster_variant_1_x = ['25133px','25444px'];
var aipster_variant_1_y = ['-734px','-734px'];

var aipster_variant_2_x = ['25025px','25337px','25588px'];
var aipster_variant_2_y = ['-893px','-896px','-896px'];

var aipster_variant_3_x = ['24000px'];
var aipster_variant_3_y = ['-1007px'];


var pumpkin_x = ['41672px','41555px','41265px','40838px','40705px','40480px','40495px','40735px','40972px','40225px','39950px',  '42375px','42710px','43120px','43420px','43330px','43578px','44050px','41833px','41274px','41508px'];
var pumpkin_y = ['276px','210px','210px','275px','210px','210px','113px','145px','145px','65px','47px','38px','118px','37px','104px','37px','37px','122px','38px','38px','39px',];

var pumpkin_variant_1_x = ['42348px','42583px','42835px'];
var pumpkin_variant_1_y = ['222px','240px','275px'];


var crab_x = ['37831px','37625px','37838px','37440px','38035px','36686px','36090px','35500px','34865px','35053px','34917px','34398px','32941px','32775px','32762px','32500px','32130px','31921px','31760px','30700px','30652px','30250px','29955px','29165px'];
var crab_y = ['-202px','-202px','-265px','-365px','-393px','-363px','-400px','-400px','-306px','-306px','-402px','-403px','-265px','-265px','-329px','-395px','-362px','-462px','-460px','-402px','-435px','-445px','-440px','-470px'];

var horned_x = ['36480px','36221px','36478px','35200px','35714px','35630px','35960px','36701px','36960px' ];
var horned_y = ['115px','43px','43px','50px','83px','-20px','-62px','-83px','-13px'];

var mushroom_squish_x =['28384px','28196px','28000px','27610px','27270px','25765px','25890px','25945px','25780px','26335px','25370px','24847px','24721px','24012px','23662px','23690px','22955px','22670px','22780px','22565px','21600px','20970px','20568px','20625px','20259px','20058px','26865px','26973px','27291px','26630px','27870px','28217px','18296px','18119px','18826px','17753px','17541px','17808px','18345px','18772px','18997px'];
var mushroom_squish_y =['-529px','-461px','-495px','-428px','-468px','-323px','-323px','-392px','-490px','-460px','-486px','-457px','-526px','-560px','-470px','-560px','-305px','-287px','-430px','-429px','-595px','-578px','-610px','-771px','-724px','-643px','-705px','-688px','-675px','-725px','-725px','-692px','-566px','-564px','-643px','-675px','-742px','-742px','-740px','-740px','-741px'];

var mushroom_squish_variant_1_x = ['24882px','25279px','25710px','25072px'];
var mushroom_squish_variant_1_y = ['-250px','-267px','-392px','-360px'];

var crazy_orange_x = ['25448px','24831px','28412px','28403px','28312px','28060px','27939px','27306px','27098px','25880px','25960px','25223px','25191px','26285px','25945px','25708px','23794px','23837px','23078px','23335px','23470px','22995px','23228px','22641px','22350px','22550px','22315px'];
var crazy_orange_y = ['687px','627px','709px','645px','514px','729px','645px','753px','470px','652px','600px','585px','508px','555px','463px','403px','557px','513px','513px','506px','425px','363px','327px','553px','491px','477px','425px'];

var crazy_orange_variant_1_x = ['28795px','28740px','27524px'];
var crazy_orange_variant_1_y = ['645px','550px','583px'];

var crazy_orange_variant_2_x = ['28057px', ' 27865px','27665px'];
var crazy_orange_variant_2_y = ['451px',' 451px','451px'];

var yellow_puff_x = ['20845px','21225px','20233px','20395px','19585px','20328px','21051px','20707px','14670px','14460px','13690px','13697px','14718px'];
var yellow_puff_y = ['473px','463px','398px','398px','321px','287px','286px','256px','703px','700px','647px','580px','578px'];

var bouncing_mushroom_x = ['40675px','40750px','39615px','39772px','38995px','39542px','39843px','37259px','37798px','37637px','36908px','36915px','37366px','36913px','37834px','38020px','37665px','36560px','34834px','35482px','34083px','34833px','35165px','35473px','34429px'];
var bouncing_mushroom_y = ['574px','496px','575px','510px','473px','411px','410px','625px','545px','519px','535px','452px','452px','389px','388px','355px','321px','332px','408px','375px','343px','343px','343px','308px','278px'];

var bouncing_mushroom_variant_1_x = ['39770px','40272px'];
var bouncing_mushroom_variant_1_y = ['673px','640px'];

var bouncing_mushroom_variant_2_x = ['33876px','34241px'];
var bouncing_mushroom_variant_2_y = ['59px','92px'];


var mushroom_ball_x = ['27774px','27056px','29705px','29404px','29631px','27786px','27156px','28211px','28337px','25496px','25309px','25387px','26057px','26142px','24987px','26229px'];
var mushroom_ball_y = ['19px','-14px','116px','-24px','-26px','-44px','-109px','-205px','-241px','89px','24px','-7px','-9px','-42px','-53px','-107px'];

var mushroom_ball_variant_1_x = ['27532px','25913px'];
var mushroom_ball_variant_1_y = ['-15px','-88px'];

var mushroom_ball_variant_2_x = ['30280px'];
var mushroom_ball_variant_2_y = ['149px'];

var mushroom_ball_variant_3_x = ['29724px'];
var mushroom_ball_variant_3_y = ['34px'];

var mushroom_ball_variant_4_x = ['28411px','28679px'];
var mushroom_ball_variant_4_y = ['-142px','-208px'];

var mushroom_ball_variant_mixed_x = ['33065px','33525px','29986px','30675px','30359px'];
var mushroom_ball_variant_mixed_y = ['201px','166px','145px','-29px','-57px'];

var yellow_hairy_x = ['12954px','12728px','12260px','12826px','12668px','12206px','13516px','13680px','15930px','16528px','15944px','15008px','16838px','15392px','15960px','20284px','19966px','18712px','19112px','18422px','18492px','18990px','19766px','20614px','20722px','23044px'];
var yellow_hairy_y = ['367px','232px','142px','141px','133px','52px','8px','8px','35px','34px','-51px','-92px','-136px','-142px','-183px','10px','-1px','-54px','-82px','-106px','-159px','-211px','-263px','-171px','-217px','9px'];

var yellow_hairy_variant_1_x = ['14176px','16502px'];
var yellow_hairy_variant_1_y = ['1px','-52px'];

var yellow_hairy_variant_2_x = ['13420px','17506px'];
var yellow_hairy_variant_2_y = ['358px','-177px'];

var yellow_hairy_variant_3_x = ['22678px','23144px','23968px'];
var yellow_hairy_variant_3_y = ['213px','189px','-73px'];

var yellow_hairy_variant_4_x = ['10990px','19452px'];
var yellow_hairy_variant_4_y = ['160px','-238px'];


var yellow_hairy_variant_5_x = ['11748px'];
var yellow_hairy_variant_5_y = ['225px'];


DisplayMonsterMarkers(monsters_yellow_hairy,yellow_hairy_variant_2_x,yellow_hairy_variant_2_y,"Images/Monsters/yellow_hairy_monster_variant_2.png",true);

DisplayMonsterMarkers(monsters_yellow_hairy,yellow_hairy_variant_3_x,yellow_hairy_variant_3_y,"Images/Monsters/yellow_hairy_monster_variant_3.png",true);

DisplayMonsterMarkers(monsters_yellow_hairy,yellow_hairy_variant_5_x,yellow_hairy_variant_5_y,"Images/Monsters/yellow_hairy_monster_variant_5.png",true);

DisplayMonsterMarkers(monsters_yellow_hairy,yellow_hairy_x,yellow_hairy_y,"Images/Monsters/yellow_hairy_monster.png",false);


DisplayMonsterMarkers(monsters_yellow_hairy,yellow_hairy_variant_4_x,yellow_hairy_variant_4_y,"Images/Monsters/yellow_hairy_monster_variant_4.png",true);

DisplayMonsterMarkers(monsters_yellow_hairy,yellow_hairy_variant_1_x,yellow_hairy_variant_1_y,"Images/Monsters/yellow_hairy_monster_variant_1.png",true);

DisplayMonsterMarkers(monsters_mushroom_ball,mushroom_ball_variant_1_x,mushroom_ball_variant_1_y,"Images/Monsters/mushroom_ball_variant_1.png",true);


DisplayMonsterMarkers(monsters_mushroom_ball,mushroom_ball_variant_4_x,mushroom_ball_variant_4_y,"Images/Monsters/mushroom_ball_variant_4.png",true);
DisplayMonsterMarkers(monsters_mushroom_ball,mushroom_ball_x,mushroom_ball_y,"Images/Monsters/mushroom_ball.png",false);

DisplayMonsterMarkers(monsters_mushroom_ball,mushroom_ball_variant_2_x,mushroom_ball_variant_2_y,"Images/Monsters/mushroom_ball_variant_2.png",true);

DisplayMonsterMarkers(monsters_mushroom_ball,mushroom_ball_variant_3_x,mushroom_ball_variant_3_y,"Images/Monsters/mushroom_ball_variant_3.png",true);


DisplayMonsterMarkers(monsters_mushroom_ball,mushroom_ball_variant_mixed_x,mushroom_ball_variant_mixed_y,"Images/Monsters/mushroom_ball_variant_mixed.png",true);


DisplayMonsterMarkers(monsters_bouncing_mushroom,bouncing_mushroom_variant_1_x,bouncing_mushroom_variant_1_y,"Images/Monsters/bouncing_mushroom_variant_1.png",true);
DisplayMonsterMarkers(monsters_bouncing_mushroom,bouncing_mushroom_x,bouncing_mushroom_y,"Images/Monsters/bouncing_mushroom.png",false);
DisplayMonsterMarkers(monsters_bouncing_mushroom,bouncing_mushroom_variant_2_x,bouncing_mushroom_variant_2_y,"Images/Monsters/bouncing_mushroom_variant_2.png",true);

DisplayMonsterMarkers(monsters_yellow_puff,yellow_puff_x,yellow_puff_y,"Images/Monsters/yellow_puff_monster.png",false)


DisplayMonsterMarkers(monsters_crazy_orange,crazy_orange_x,crazy_orange_y,"Images/Monsters/orange_crazy.png",false);

DisplayMonsterMarkers(monsters_crazy_orange,crazy_orange_variant_1_x,crazy_orange_variant_1_y,"Images/Monsters/orange_crazy_variant_1.png",true);
DisplayMonsterMarkers(monsters_crazy_orange,crazy_orange_variant_2_x,crazy_orange_variant_2_y,"Images/Monsters/orange_crazy_variant_2.png",true);


DisplayMonsterMarkers(monsters_aipster,aipster_x,aipster_y,'Images/Monsters/aipster.png',false);

DisplayMonsterMarkers(monsters_aipster,aipster_variant_1_x,aipster_variant_1_y,"Images/Monsters/aipster_variant_1.png",true);
DisplayMonsterMarkers(monsters_aipster,aipster_variant_2_x,aipster_variant_2_y,"Images/Monsters/aipster_variant_2.png",true);

DisplayMonsterMarkers(monsters_aipster,aipster_variant_3_x,aipster_variant_3_y,"Images/Monsters/aipster_variant_3.png",true);

DisplayMonsterMarkers(monsters_pumpkin,pumpkin_variant_1_x,pumpkin_variant_1_y,'Images/Monsters/pumpkin_creeper_variant_1.png',true);
DisplayMonsterMarkers(monsters_pumpkin,pumpkin_x,pumpkin_y,'Images/Monsters/pumpkin_creeper.png',false);
DisplayMonsterMarkers(monsters_horned,horned_x,horned_y,'Images/Monsters/horned_monster.png',false);
DisplayMonsterMarkers(monsters_crab,crab_x,crab_y,'Images/Monsters/crab.png',false);

DisplayMonsterMarkers(monsters_mushroom_squish,mushroom_squish_variant_1_x,mushroom_squish_variant_1_y,'Images/Monsters/mushroom_squish_variant_1.png',true);



DisplayMonsterMarkers(monsters_mushroom_squish,mushroom_squish_x,mushroom_squish_y,'Images/Monsters/mushroom_squish.png',false);











function DisplayMonsterMarkers(monster_type,monster_x,monster_y,monster_img_src,is_variant){

    for (let i = 0 ; i <monster_x.length;i++){
        var markerlocDiv = document.createElement('div');
        markerlocDiv.className = (is_variant)?'marker-loc m-variant':'marker-loc';
        markerlocDiv.style.width = monster_x[i];
        markerlocDiv.style.bottom = monster_y[i];
        
        var markerDiv = document.createElement('div');
        markerDiv.className = (is_variant)?'marker-variant':'marker';

        var monster_img = document.createElement('img');
        monster_img.src = monster_img_src;
        markerDiv.appendChild(monster_img);
        markerlocDiv.appendChild(markerDiv);
        monster_type.appendChild(markerlocDiv);
    }

}