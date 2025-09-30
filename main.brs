
function Main()
    print "IPTV Player Roku App Started"

    ' Create a MessagePort for the SceneGraph application
    msgPort = CreateObject("roMessagePort")

    ' Create the SceneGraph application component
    m.top = CreateObject("roSGScreen")
    m.top.SetMessagePort(msgPort)

    ' Set the initial scene
    m.top.CreateScene("ChannelScreen")

    ' Main event loop
    while(true)
        msg = wait(0, msgPort)
        
        if type(msg) = "roSGScreenEvent"
            if msg.IsScreenClosed()
                print "IPTV Player Roku App Closed"
                exit while
            end if
        end if
    end while
end function

