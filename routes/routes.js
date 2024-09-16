const { 
    cont_GameDetails,
    cont_PlayerRegistration,
    cont_LoginPLayer,
    cont_LoginPLayerSession,
    cont_userAdminRegistration,
    cont_allUser,
    cont_adminupdatedetails,
    cont_adminuserdelete,
    cont_adminLogin,
    cont_adminLoginSession,
    cont_inscreategames,
    cont_insclosegames,
    cont_insdealinggames,
    cont_insdrawgames,
    cont_inscancelgames,
    cont_getallgamesjournal,
    cont_gamesjournalselball,
    cont_summarywinningplayer,
    cont_insroundsviewer,
    cont_getselroundsviewer,
    cont_playersJournalins,
    cont_selplayersjournalbyround,
    cont_betjournalselbyround,
    cont_playersjournalselsummarypergamesa,
    cont_playersjournalsel,
    cont_insertoperator,
    cont_seloperatorlist,
    cont_insiscashincashtransc,
    cont_inscashierregistration,
    cont_selcashierlisting,
    cont_inscashierlogin,
    cont_inscashierloginbysession,
    cont_gamesjournaldrawtwo,
    cont_cashieractivestatus,
    cont_cashierupdprofiledetails,
    cont_cashierupdprofilepassword,
    cont_insagentregistration,
    cont_selaffiliateslisting,
    cont_agentupdprofiledetails,
    cont_agentupdprofilepassword,
    cont_agentactivestatus,
    cont_selplayerbyaffialitecode,
    cont_updplayerpassword,
    cont_updplayerprofiledetails,
    cont_cashierreporttransaction,
    cont_playerwalletbalance,
    cont_insaffiliatelogin,
    cont_selaffiliateloginbysession,
    cont_updsidebetoddeven,
    cont_getplayersdetailsbydaterange,
    cont_getagentcommission,
    cont_getsubagentbyma,
    cont_getplayerselbyaffiliate,

} = require('../controller/controller')
const router = require('express').Router()

//Game Details
router.get('/get_game_rooms', cont_GameDetails)

//Player Registration
router.post('/player_registration', cont_PlayerRegistration)

//Player Login
router.post('/player_login', cont_LoginPLayer)

//Player Login Session
router.get('/player_login_Session', cont_LoginPLayerSession)

//Admins Registration
router.post('/user_admin_registration', cont_userAdminRegistration)

//Admin Users Listing
router.get('/all_User', cont_allUser)

//Admin UPD
router.post('/adminupdatedetails', cont_adminupdatedetails)

//Admin DEL
router.delete('/adminuserdelete', cont_adminuserdelete)

//Admin Users Login
router.post('/adminLogin', cont_adminLogin)

//Admin Session Login
router.get('/adminLoginSession', cont_adminLoginSession)

//Create Games
router.post('/inscreategames', cont_inscreategames)

//Close Games
router.post('/insclosegames', cont_insclosegames)

//Deal Games
router.post('/insdealinggames', cont_insdealinggames)

//Draw Games
router.post('/insdrawgames', cont_insdrawgames)

//Cancel Games
router.post('/inscancelgames', cont_inscancelgames)

//SEL Games Journal
router.get('/getallgamesjournal', cont_getallgamesjournal)

//SEL Games Journal Balls
router.get('/gamesjournalselball', cont_gamesjournalselball)

//SEL Summary Winning Player
router.get('/summarywinningplayer', cont_summarywinningplayer)

//INS PlayerWatching
router.post('/insroundsviewer', cont_insroundsviewer)

//SEL PlayerWatching
router.get('/getselroundsviewer', cont_getselroundsviewer)

//INS Player Journal Bet
router.post('/playersJournalins', cont_playersJournalins)

//SEL Player Journal By Round
router.get('/selplayersjournalbyround', cont_selplayersjournalbyround)

//SEL Journal By Round
router.get('/betjournalselbyround', cont_betjournalselbyround)

//SEL Players Journal Summary Per Round
router.get('/playersjournalselsummarypergamesa', cont_playersjournalselsummarypergamesa)

//SEL Players Journal
router.get('/playersjournalsel', cont_playersjournalsel)

//INS OPERATOR
router.post('/insoperator', cont_insertoperator)

//SEL OPERATOR
router.get('/seloperatorlist', cont_seloperatorlist)

//CASH TRANSACTION
router.post('/insiscashincashtransc', cont_insiscashincashtransc)

//INS CASHIER
router.post('/inscashierregistration', cont_inscashierregistration)

//SEL CASHIER
router.get('/selcashierlisting', cont_selcashierlisting)

//INS CASHIER LOGIN
router.post('/inscashierlogin', cont_inscashierlogin)

//SEL CASHIER LOGIN SESSION
router.get('/inscashierloginbysession', cont_inscashierloginbysession)

//INS GAME DRAW VERSION2
router.post('/gamesjournaldrawtwo', cont_gamesjournaldrawtwo)

//UPD CASHIER STATUS
router.patch('/cashieractivestatus', cont_cashieractivestatus)

//UPD CASHIER DETAILS
router.patch('/cashierupdprofiledetails', cont_cashierupdprofiledetails)

//UPD CASHIER PASSWORD
router.patch('/cashierupdprofilepassword', cont_cashierupdprofilepassword)

//INS AGENT
router.post('/insagentregistration', cont_insagentregistration)

//SEL AGENT
router.get('/selaffiliateslisting', cont_selaffiliateslisting)

//UPD AGENT DETAILS
router.patch('/agentupdprofiledetails', cont_agentupdprofiledetails)

//UPD AGENT PASSWORD
router.patch('/agentupdprofilepassword', cont_agentupdprofilepassword)

//UPD AGENT STATUS
router.patch('/agentactivestatus', cont_agentactivestatus)

//SEL PLAYER
router.get('/selplayerbyaffialitecode', cont_selplayerbyaffialitecode)

//UPD PLAYER PASSWORD
router.patch('/updplayerpassword', cont_updplayerpassword)

//UPD PLAYER PASSWORD
router.patch('/updplayerpassword', cont_updplayerpassword)

//UPD PLAYER DETAILS
router.patch('/updplayerprofiledetails', cont_updplayerprofiledetails)

//SEL CASH TRANSACTIONS
router.get('/cashierreporttransaction', cont_cashierreporttransaction)

//SEL PLAYER BALANCE
router.get('/playerwalletbalance', cont_playerwalletbalance)

//INS LOGIN AGENT
router.post('/insaffiliatelogin', cont_insaffiliatelogin)

//SEL LOGIN SESSION AGENT
router.get('/selaffiliateloginbysession', cont_selaffiliateloginbysession)

//UPD WINNINGS ODD/EVEN
router.patch('/updsidebetoddeven', cont_updsidebetoddeven)

//GET PLAYERJOURNAL BY DATE
router.get('/getplayersdetailsbydaterange', cont_getplayersdetailsbydaterange)

//GET AGENT COMMISSION
router.get('/getagentcommission', cont_getagentcommission)

//GET SUB AGENT BY MA
router.get('/getsubagentbyma', cont_getsubagentbyma)

//GET PLAYER BY AGENT
router.get('/getplayerselbyaffiliate', cont_getplayerselbyaffiliate)

module.exports = router

